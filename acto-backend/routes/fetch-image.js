const express = require("express");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
const fs = require("fs");
const path = require("path");


const CACHE_DIR = path.join(process.cwd(), "UploadFiles");

// Ensure cache folder exists
if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}


const router = express.Router();

router.use("/UploadFiles", async (req, res) => {
  try {
    const filePath = !["","/"].includes(req.path) ? req.path : "/NOTFOUND";
    const localPath = getLocalPath(filePath);
    console.log({localPath});
    const remoteUrl = `https://admin.actopass.co.in/UploadFiles${filePath}`;

    // Ensure folder exists for nested paths
    fs.mkdirSync(path.dirname(localPath), { recursive: true });

    // Check if cached file exists
    if (fs.existsSync(localPath)) {
      // Serve from local cache
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.setHeader("Cache-HIT", "1");
      return fs.createReadStream(localPath).pipe(res);
    }

    const response = await fetch(remoteUrl);
    console.log("Image Server Response: ", response.status)
    if (!response.ok) {
      return res.status(response.status).send("Failed to fetch image");
    }

    const contentType = response.headers.get("content-type");
    if (contentType) res.setHeader("Content-Type", contentType);

    // Optional: set caching for browser
    res.setHeader("Cache-Control", "public, max-age=86400"); // 1 day

    // Stream remote body directly to client
    response.body.pipe(res);

    // Pipe to temp file and write in background
    const tempPath = localPath + ".tmp";
    const fileStream = fs.createWriteStream(tempPath);
    response.body.pipe(fileStream);

    fileStream.on("finish", () => {
      fs.rename(tempPath, localPath, (err) => {
        if (err) console.error("Error saving file:", err);
      });
    });
    fileStream.on("error", (err) => {console.log("Error writing file: ", err)})

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching file");
  }
});


function getLocalPath(filePath) {
  return path.join(CACHE_DIR, filePath);
}


module.exports = router;
