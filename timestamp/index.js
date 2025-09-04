var express = require("express");
const cors = require("cors");
var app = express();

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

// API endpoint with optional "date" parameter
app.get("/api/:date?", (req, res) => {
    const { date: dateParam } = req.params;

    // If no date is provided, return current date/time
    if (!dateParam) {
        const date = new Date();
        return res.json({ unix: date.getTime(), utc: date.toUTCString() });
    }

    // If the parameter is only digits, treat it as a UNIX timestamp (ms)
    // Otherwise, try to parse it as a date string
    const date = /^\d+$/.test(dateParam) ? new Date(parseInt(dateParam)) : new Date(dateParam);

    // Handle invalid date values
    if (isNaN(date.getTime())) {
        return res.json({ error: "Invalid Date" });
    }

    // Return valid response in both UNIX (ms) and UTC string formats
    res.json({ unix: date.getTime(), utc: date.toUTCString() });
});

// Start server
app.listen(port, function () {
    console.log(`Listening on port ${port}`);
});
