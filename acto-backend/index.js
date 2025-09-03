require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

// import { fileURLToPath } from "url";
const bookingRoutes = require("./routes/booking");
const finalizeRoutes = require("./routes/verify-and-finalize");
const visitorsTrackingRoutes = require("./routes/visitorsTracking");
const razorpayRoutes = require("./routes/rozorpayment");
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
const app = express();
// app.use(cors());
// Optional fetch support
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
//  Apply CORS correctly here BEFORE routes
// const allowedOrigins = [process.env.BASE_URL || "http://localhost:5173"];
const allowedOrigins = process.env.ALLOWED_ORIGINS.split(",").map((o) =>
  o.trim()
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));
app.use(express.json());

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS: " + origin));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ extended: true, limit: "30mb" }));
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; connect-src 'self' http://localhost:9000 https://dgq88cldibal5.cloudfront.net https://api-preprod.phonepe.com https://sentry.phonepe.com; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' 'unsafe-eval'"
  );

  next();
});
// Routes
app.use("/gateway/booking", bookingRoutes);
app.use("/gateway/finalize", finalizeRoutes);
app.use("/gateway", visitorsTrackingRoutes);
app.use("/gateway/razorpay", razorpayRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("FastTicket API is working");
});

// Proxy route for city list
app.get("/gateway/citylist", async (req, res) => {
  try {
    const result = await fetch(`${process.env.API_BASE_URL}/api/City`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await result.json();
    res.json(data);
  } catch (err) {
    console.error("API Proxy Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/gateway/events/:city/:page", async (req, res) => {
  const { city, page } = req.params;

  try {
    const url = `${process.env.API_BASE_URL}/api/HomeScreen/AllData_Location_Datewise/${city}/${page}/12`;

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Proxy error:", err);
    res.status(500).json({ message: "Server error" });
  }
});
//artist

app.get("/gateway/artists/:page/:limit", async (req, res) => {
  try {
    const { page, limit } = req.params;
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Search/GetAllAsync-Artist/${page}/${limit}`,
      {
        headers: {
          "Content-Type": "application/json",
          // Add auth headers if needed
        },
      }
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("❌ Proxy error for /gateway/artists:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// organizer
app.get("/gateway/organizer/list", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Search/GetAllAsync-Organizer/1/10`
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error fetching organizer list:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// auth
// Proxy for SearchMobileNo
const otpStore = new Map();
console.log("otpStore after set:", Array.from(otpStore.entries()));

// Search Mobile
app.post("/gateway/auth/search-mobile", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Mobile_Login/SearchMobileNoNew`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();

    const { AuthorizationKey, otp, MobileNo } = data;
    // const mobile = req.body?.MobileNo || req.body?.mobile;
    const mobile = (req.body?.MobileNo || req.body?.mobile || "").toString();
    if (otp && mobile) {
      otpStore.set(mobile, {
        otp: otp.toString(),
        userData: data,
      });
      console.log("Stored OTP & user data:", mobile, otp);
      console.log("Current otpStore:", Array.from(otpStore.entries()));
    }

    res.json({
      ...data,
      hasOtp: !!otp,
      hasAuthorizationKey: !!AuthorizationKey,
    });
  } catch (err) {
    console.error("search-mobile error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Verify OTP
app.post("/gateway/auth/verify-otp", async (req, res) => {
  const { mobile, otp } = req.body;
  const entry = otpStore.get(mobile.toString());

  if (!entry) {
    return res
      .status(400)
      .json({ success: false, message: "OTP expired or not found" });
  }

  if (entry.otp !== otp.toString()) {
    return res.status(401).json({ success: false, message: "Invalid OTP" });
  }

  // OTP valid → remove from store
  otpStore.delete(mobile.toString());

  const data = entry.userData;
  const isExistingUser = data?.response === "0";
  const bearerToken = `Bearer ${data?.AuthorizationKey}`;

  if (isExistingUser) {
    return res.json({
      success: true,
      message: "OTP verified",
      isExistingUser: true,
      bearer: bearerToken,
      user: {
        MobileNo: data?.MobileNo,
        Mobile_Loginid: data?.Mobile_Loginid || "",
        FirstName: data?.FirstName || "",
        LastName: data?.LastName || "",
        FullName: data?.FullName || "",
        Gender: data?.Gender || "",
        DOB: data?.DOB || "",
        CityName: data?.CityName || "",
        CityId: data?.CityId || "",
        UserCode: data?.UserCode || "",
        Profile_Image: data?.Profile_Image || "",
        AuthorizationKey: data?.AuthorizationKey || "",
        IsKhelaiyaRegistered: data?.IsKhelaiyaRegistered || false,
        IsNewCustomer: data?.IsNewCustomer,
      },
    });
  } else {
    return res.json({
      success: true,
      message: "OTP verified",
      isExistingUser: false,
    });
  }
});

// Proxy for CreateMobileNo
app.post("/gateway/auth/create-mobile", async (req, res) => {
  const authHeader = req.headers["authorization"];
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Mobile_Login/CreateMobileNo`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("create-mobile failed:", errText);
      return res.status(response.status).json({ message: errText });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("create-mobile error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Proxy for getUser (WithoutOTP_SearchMobileNo)
app.post("/gateway/auth/get-user", async (req, res) => {
  const authHeader = req.headers["authorization"];
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Mobile_Login/WithoutOTP_SearchMobileNo`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("get-user failed:", errText);
      return res.status(response.status).json({ message: errText });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("get-user error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Proxy for UpdateMobileNo

app.put("/gateway/auth/update-mobile", async (req, res) => {
  const authHeader = req.headers["authorization"];

  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Mobile_Login/UpdateMobileNo`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("update-mobile error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Check Availability - Single Day
app.post("/gateway/availability/single", async (req, res) => {
  const authHeader = req.headers["authorization"];
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Payment/check-availability-tracking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    const status = response.status;
    const contentType = response.headers.get("content-type");
    const rawText = await response.text();

    // Try to parse only if it's valid JSON
    if (contentType && contentType.includes("application/json")) {
      const json = JSON.parse(rawText);
      return res.status(status).json(json);
    } else {
      return res.status(500).json({
        message: "Invalid JSON response from API",
        status,
        contentType,
        rawText,
      });
    }
  } catch (err) {
    console.error("Single day availability error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Check Availability - Season Pass
app.post("/gateway/availability/season", async (req, res) => {
  const authHeader = req.headers["authorization"];

  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Payment/check-availability-season-tracking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    const status = response.status;
    const contentType = response.headers.get("content-type");
    const rawText = await response.text();

    // ✅ Safely parse only valid JSON
    if (contentType && contentType.includes("application/json")) {
      const json = JSON.parse(rawText);
      return res.status(status).json(json);
    } else {
      return res.status(500).json({
        message: "Invalid JSON response from API",
        status,
        contentType,
        rawText,
      });
    }
  } catch (err) {
    console.error("❌ Season pass availability error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
});

// Check Availability - Combo Pass
app.post("/gateway/availability/combo", async (req, res) => {
  const authHeader = req.headers["authorization"];

  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Payment/check-availability-combo-tracking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify(req.body),
      }
    );

    const status = response.status;
    const contentType = response.headers.get("content-type");
    const rawText = await response.text();

    if (contentType && contentType.includes("application/json")) {
      const json = JSON.parse(rawText);
      return res.status(status).json(json);
    } else {
      return res.status(500).json({
        message: "Invalid JSON response from API",
        status,
        contentType,
        rawText,
      });
    }
  } catch (err) {
    console.error("Combo pass availability error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Event details
app.get("/gateway/event/details/:eventMasterId", async (req, res) => {
  const { eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/HomeScreen/get_eventmasterbyid/${eventMasterId}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Event details error:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// Event details // NAVRATRI PAGE
app.get("/gateway/premium-event/:cityId", async (req, res) => {
  const { cityId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/HomeScreen/PremiumEvent2/${cityId}/theme1`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Event details error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// List of Venues
app.get("/gateway/venue/list/:organizerId/:eventMasterId", async (req, res) => {
  const { organizerId, eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/ListofVenues/Venues/${organizerId}/${eventMasterId}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("List of Venues error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Event DateTime
app.get("/gateway/event/datetime/:eventMasterId", async (req, res) => {
  const { eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/EventDateTime/get_eventmasterbyid/${eventMasterId}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Event DateTime error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Ticket Types
app.get("/gateway/ticket/types/:eventMasterId", async (req, res) => {
  const { eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/TicketType/${eventMasterId}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Ticket Types error:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// Ticket Types API
app.get("/gateway/ticket/types/:eventMasterId/:eventDate", async (req, res) => {
  const { eventMasterId, eventDate } = req.params;

  const url = `${process.env.API_BASE_URL}/api/TicketType/${eventMasterId}/${eventDate}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Ticket Types error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//session pass id
app.get("/gateway/ticket/session/types/:sessionId", async (req, res) => {
  const { sessionId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/BookTicketList/BookTicket_Sessionid/${sessionId}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Ticket Types error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Combo Quantity Details
app.get("/gateway/combo/qty/:eventMasterId", async (req, res) => {
  const { eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/EventMaster_Session_ComoboType/GetComoboQty_Details/${eventMasterId}`;

  const authHeader = req.headers["authorization"];

  try {
    const response = await fetch(url, {
      headers: {
        Authorization: authHeader,
        Accept: "*/*",
      },
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Combo Quantity error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Combo Type Details
app.get("/gateway/combo/type/:eventMasterId/:TicketQty", async (req, res) => {
  const { eventMasterId, TicketQty } = req.params;
  const url = `${process.env.API_BASE_URL}/api/EventMaster_Session_ComoboType/GetComobo_Type_Details/${eventMasterId}/${TicketQty}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Combo Type error:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// Session Type Details
app.get("/gateway/session/type/:eventMasterId", async (req, res) => {
  const { eventMasterId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/EventMaster_Session_ComoboType/GetSession_Type_Details/${eventMasterId}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Session Type Details error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//questionform
app.get("/gateway/event/:id", async (req, res) => {
  const { id } = req.params;
  const url = `${process.env.API_BASE_URL}/api/HomeScreen/EventMaster/${id}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("questionform error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Upload base64 image
app.post("/gateway/event/upload-image", async (req, res) => {
  const url = `${process.env.API_BASE_URL}/api/HomeScreen/Base64ConvertImage`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Upload base64 image error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Submit multiple answers
app.post("/gateway/event/submit-answers", async (req, res) => {
  const url = `${process.env.API_BASE_URL}/api/HomeScreen/EventMaster/Multiple_answer`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("multiple error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST: Apply Discount
app.post("/gateway/discount/apply", async (req, res) => {
  try {
    const response = await fetch(`${process.env.API_BASE_URL}/api/Discount`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    let data = null;
    const text = await response.text();

    if (text) {
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error("Invalid JSON from API:", text);
        return res.status(502).json({
          message: "Failed to parse discount API response",
          detail: e.message,
        });
      }
    }

    res.status(response.status).json(data || {});
  } catch (err) {
    console.error("Error applying discount:", err);
    res.status(502).json({
      message: "Failed to apply discount",
      detail: err.message || "Unknown error",
    });
  }
});

// GET: Upcoming Discounts
app.get("/gateway/discount/upcoming/:pageIndex/:pageSize", async (req, res) => {
  const { pageIndex, pageSize } = req.params;
  const { OrganizerLoginid, EventMasterId } = req.query;

  try {
    const url = `${process.env.API_BASE_URL}/api/Discount/UpcomingAllDiscount/${pageIndex}/${pageSize}?OrganizerLoginid=${OrganizerLoginid}&EventMasterId=${EventMasterId}`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error fetching upcoming discounts", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET: Single Discount/Hide discount
app.get(
  "/gateway/discount/single/:EventMasterid/:PromoCode/:TotalPrice/:TotalTicketQty",
  async (req, res) => {
    const { EventMasterid, PromoCode, TotalPrice, TotalTicketQty } = req.params;
    const { MobileNo } = req.query;

    try {
      const url = `${process.env.API_BASE_URL}/api/Discount/SingelDiscount/${EventMasterid}/${PromoCode}/${TotalPrice}/${TotalTicketQty}?MobileNo=${MobileNo}`;

      const response = await fetch(url);
      const data = await response.json();

      res.status(response.status).json(data);
    } catch (err) {
      console.error("Error fetching single discount", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// GET: Blog GetAll
app.get("/gateway/discount/blog/:pageIndex/:pageSize", async (req, res) => {
  const { pageIndex, pageSize } = req.params;
  try {
    const url = `${process.env.API_BASE_URL}/api/Search/GetAllAsync-Blog/${pageIndex}/${pageSize}`;
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error fetching blog", err);
    res.status(500).json({ message: "Server error" });
  }
});

// SearchResults
app.get("/gateway/search/event-city", async (req, res) => {
  const { pageIndex = 1, pageSize = 10, searchBy = "" } = req.query;

  const url = `${
    process.env.API_BASE_URL
  }/api/Search/SearchData-EventAndCityWise/${pageIndex}/${pageSize}?searchBy=${encodeURIComponent(
    searchBy
  )}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error in /gateway/search/event-city", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/gateway/search/city", async (req, res) => {
  const { pageIndex = 1, pageSize = 10, searchBy = "" } = req.query;

  const url = `${
    process.env.API_BASE_URL
  }/api/Search/SearchData-CityWise/${pageIndex}/${pageSize}?searchBy=${encodeURIComponent(
    searchBy
  )}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error in /gateway/search/city", err);
    res.status(500).json({ message: "Server error" });
  }
});

// tickits get//history//
app.get("/gateway/tickets/:mobile/:type", async (req, res) => {
  const { mobile, type } = req.params;
  // const { PageIndex = 1, PageCount = 10 } = req.query;
  const url = `${process.env.API_BASE_URL}/api/BookTicketList/AllTicket/${mobile}/${type}`;
  // const url = `${process.env.API_BASE_URL}/api/BookTicketList/AllTicket/${mobile}/${type}?PageIndex=${PageIndex}&PageCount=${PageCount}`;

  const authHeader = req.headers.authorization;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
    });

    const contentType = response.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      const text = await response.text();
      console.error("Non-JSON response:", text);
      return res.status(500).json({ message: "Invalid response from API" });
    }

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error in /gateway/tickets:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// tickits detail page
app.get("/gateway/ticket/:ticketId", async (req, res) => {
  const { ticketId } = req.params;
  const url = `${process.env.API_BASE_URL}/api/BookTicketList/BookTicketid_New/${ticketId}`;

  const authHeader = req.headers.authorization;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
    });

    const contentType = response.headers.get("content-type");

    if (!contentType?.includes("application/json")) {
      const text = await response.text();
      console.error("Non-JSON response:", text);
      return res.status(500).json({ message: "Invalid response from API" });
    }

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Error in /gateway/ticket/:ticketId:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//search event explore page
app.get("/gateway/search/city-wise/:page/:size", async (req, res) => {
  const { page, size } = req.params;
  const searchBy = req.query.searchBy || "";

  const url = `${
    process.env.API_BASE_URL
  }/api/Search/SearchData-CityWise/${page}/${size}?searchBy=${encodeURIComponent(
    searchBy
  )}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const response = await fetch(url, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const contentType = response.headers.get("content-type");

    if (!response.ok) {
      const errorText = await response.text();
      console.error("🔴 Backend API Error:", response.status, errorText);
      return res.status(response.status).json({
        message: "API error",
        status: response.status,
        error: errorText,
      });
    }

    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      console.error("❌ Invalid JSON response:", text);
      return res.status(500).json({
        message: "Invalid content-type from API",
        raw: text,
      });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    console.error("🔥 Catch block error in /search/city-wise:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//payment

// Combo Pass Payment
app.post("/gateway/payment/combo", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/BookingFlow/BookingFlow_Payment_ComboPass`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Combo payment error:", err);
    res.status(500).json({ message: "Combo payment server error" });
  }
});

// Session Pass Payment
app.post("/gateway/payment/session", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/BookingFlow/BookingFlow_Payment_SessionPass`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Session payment error:", err);
    res.status(500).json({ message: "Session payment server error" });
  }
});

// Single Day Pass Payment
app.post("/gateway/payment/single", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/BookingFlow/BookingFlow_Payment_SingleDay`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(req.headers.authorization && {
            Authorization: req.headers.authorization,
          }),
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Single payment error:", err);
    res.status(500).json({ message: "Single payment server error" });
  }
});

//phone-pay payment

//listyourshow api
app.post("/gateway/list-your-show", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Temp_Organizer_EventWiseing`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("List Your Show submission error:", err);
    res.status(500).json({ message: "Server error while submitting form" });
  }
});

// pament api

app.post("/gateway/combo", async (req, res) => {
  const response = await fetch(
    `${process.env.API_BASE_URL}/api/Payment/comboProcessTransaction`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    }
  );
  const data = await response.json();
  res.json(data);
});

app.post("/gateway/session", async (req, res) => {
  const response = await fetch(
    `${process.env.API_BASE_URL}/api/Payment/sessionProcessTransaction`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    }
  );
  const data = await response.json();
  res.json(data);
});

app.post("/gateway/single", async (req, res) => {
  const response = await fetch(`${process.env.API_BASE_URL}/api/Payment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req.body),
  });
  const data = await response.json();
  res.json(data);
});

////last tracking
app.post("/gateway/visitors/tracking", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/VisitorsTracking/update-visitors-tracking-aftereventclick`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Visitors Tracking API error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//meta tag----- SEO URL
app.get("/gateway/meta-tags", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/MetaTagManagementMaster`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          accept: "*/*",
        },
        timeout: 5000,
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("MetaTagManagementMaster API error:", error);
    const status = error.message.includes("HTTP error")
      ? parseInt(error.message.split("status: ")[1])
      : 500;
    res.status(status).json({
      message: error.message || "Internal server error",
    });
  }
});

app.post("/gateway/contactus", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/tblContactUs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      }
    );
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("List Your Show submission error:", err);
    res.status(500).json({ message: "Server error while submitting form" });
  }
});
app.get("/gateway/artist-json", async (req, res) => {
  try {
    const filePath = decodeURIComponent(req.query.filePath);
    const response = await fetch(filePath);
    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch" });
    }
    const data = await response.json();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 1 GET Sponsor List
app.get("/gateway/sponsor/list/:eventId/:page/:limit", async (req, res) => {
  try {
    const { eventId, page, limit } = req.params;

    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Sponsor/SponsorList/${eventId}/${page}/${limit}`,
      {
        method: "GET",
        headers: { accept: "*/*" },
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Sponsor List API error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// 2 GET Sponsor Details
app.get("/gateway/sponsor/details/:sponsorId", async (req, res) => {
  try {
    const { sponsorId } = req.params;

    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Sponsor/SponsorDetails/${sponsorId}`,
      {
        method: "GET",
        headers: { accept: "*/*" },
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Sponsor Details API error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

//  New API endpoint
app.post("/gateway/booking-success-tracking", async (req, res) => {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/api/Payment/BookingTicket_Success_tracking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error("Booking Success Tracking Error:", err);
    res
      .status(500)
      .json({ message: "Server error while tracking booking success" });
  }
});
// Serve static React files
// app.use(express.static(path.join(__dirname, "dist")));
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "dist", "index.html"));
// });
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Actopass Server started on port http://localhost:${PORT}`);
});
