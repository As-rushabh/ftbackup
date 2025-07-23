import express from "express";
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
import dotenv from "dotenv";
dotenv.config();


const router = express.Router();

router.post("/visitors-tracking", async (req, res) => {
  const { ChangeAPI } = req.body;

  let endpoint = "visitors-tracking";

  if (ChangeAPI === 2) {
    endpoint = "visitors-tracking-aftereventclick";
  } else if (ChangeAPI === 3) {
    endpoint = "update-visitors-tracking-aftereventclick";
  }

  const url = `${process.env.API_BASE_URL}/api/VisitorsTracking/${endpoint}`;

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
    console.error("❌ visitors-tracking error:", err);
    res.status(500).json({ message: "Server error" });
  }
});


export default router;
