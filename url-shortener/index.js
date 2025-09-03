require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dns = require("dns");
const app = express();

// Basic Configuration
const port = process.env.PORT || 3000;

// Middleware: parse URL-encoded form data
app.use(express.urlencoded({ extended: false }));

// Enable CORS (so FCC tests & external clients can access API)
app.use(cors());

app.use("/public", express.static(`${process.cwd()}/public`));

// Default route -> serves the main HTML page
app.get("/", function (req, res) {
    res.sendFile(process.cwd() + "/views/index.html");
});

// In-memory database
let id = 1; // counter for short URLs
let urls = []; // array to store { original_url, short_url }

// POST endpoint: create a shortened URL
app.post("/api/shorturl", (req, res) => {
    try {
        const cleanUrl = req.body.url.trim();

        // Validate format (must start with http:// or https://)
        if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
            return res.json({ error: "invalid url" });
        }

        // Extract hostname for DNS check
        const hostname = new URL(cleanUrl).hostname;

        // Check if the hostname actually resolves
        dns.lookup(hostname, (err) => {
            if (err) return res.json({ error: "invalid url" });

            // Store the URL in memory with an incrementing short_url id
            urls.push({ original_url: cleanUrl, short_url: id++ });

            // Respond with the stored object
            res.json(urls[urls.length - 1]);
        });
    } catch (err) {
        // Catch invalid URL strings
        res.json({ error: "invalid url" });
    }
});

// GET endpoint: redirect using a short_url
app.get("/api/shorturl/:id", (req, res) => {
    const { id } = req.params;

    // Find the entry with matching short_url
    const url = urls.find((url) => url.short_url.toString() === id);

    if (url) return res.redirect(url.original_url);

    // If not found, return error JSON
    res.json({ error: "No short URL found for the given input" });
});

// Start server
app.listen(port, function () {
    console.log(`Listening on port ${port}`);
});
