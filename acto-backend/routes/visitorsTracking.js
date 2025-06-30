const express = require("express");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
require("dotenv").config();

const router = express.Router();

router.post("/visitors-tracking", async (req, res) => {
  const url = `${process.env.API_BASE_URL}/api/VisitorsTracking/visitors-tracking`;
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

module.exports = router;
