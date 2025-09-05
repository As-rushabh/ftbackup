const express = require("express");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));


const router = express.Router();

router.use("/UploadFiles", async (req, res) => {
  try {
    const remoteUrl = `https://admin.actopass.co.in/UploadFiles${req.path}`;
    const response = await fetch(remoteUrl);
    if (!response.ok) {
      return res.status(response.status).send("Failed to fetch image");
    }

    const contentType = response.headers.get("content-type");
    if (contentType) res.setHeader("Content-Type", contentType);

    // Optional: set caching for browser
    res.setHeader("Cache-Control", "public, max-age=86400"); // 1 day

    // Stream remote body directly to client
    response.body.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching file");
  }});

module.exports = router;
