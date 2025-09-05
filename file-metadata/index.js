const express = require("express");
const cors = require("cors");
const multer = require("multer");
require("dotenv").config();
const app = express();

// Configure storage (files will be saved in 'uploads/' folder)
const upload = multer({ dest: "uploads/" });

// Basic Configuration
const port = process.env.PORT || 3000;

// Enable CORS (so FCC tests & external clients can access API)
app.use(cors());

app.use("/public", express.static(process.cwd() + "/public"));

// Default route -> serves the main HTML page
app.get("/", function (req, res) {
    res.sendFile(process.cwd() + "/views/index.html");
});

// Route to handle file upload
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
    // If no file was uploaded, return error JSON
    if (!req.file) res.json({ error: "No file uploaded" });

    // Destructure required file properties from req.file
    const { originalname: name, mimetype: type, size } = req.file;

    // Send file metadata as JSON response
    res.json({ name, type, size });
});

// Start server
app.listen(port, function () {
    console.log(`Listening on port ${port}`);
});
