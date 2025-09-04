require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// Basic Configuration
const port = process.env.PORT || 3000;

// Enable CORS (so FCC tests & external clients can access API)
app.use(cors());

// http://expressjs.com/en/starter/static-files.html
app.use(express.static("public"));

// Default route -> serves the main HTML page
app.get("/", function (req, res) {
    res.sendFile(__dirname + "/views/index.html");
});

// API endpoint -> returns client information
app.get("/api/whoami", (req, res) => {
    // Get IP address of the client
    const ipaddress = req.ip;

    // Get preferred language(s) from request headers
    const language = req.headers["accept-language"];

    // Get browser/software details from request headers
    const software = req.headers["user-agent"];

    // Send JSON response with client details
    res.json({ ipaddress, language, software });
});

// Start server
app.listen(port, function () {
    console.log(`Listening on port ${port}`);
});
