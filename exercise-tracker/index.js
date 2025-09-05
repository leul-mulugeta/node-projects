const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

// Basic Configuration
const port = process.env.PORT || 3000;

// Middleware: parse URL-encoded form data
app.use(express.urlencoded({ extended: false }));

// Enable CORS (so FCC tests & external clients can access API)
app.use(cors());

app.use(express.static("public"));

// Default route -> serves the main HTML page
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

// In-memory storage for users
let users = [];

// Create a new user
app.post("/api/users", (req, res) => {
    const username = req.body.username.trim(); // remove leading/trailing spaces
    const _id = Date.now().toString(); // simple unique ID
    const user = { username, _id };
    users.push(user);
    res.json(user); // return the created user object
});

// Get all users
app.get("/api/users", (req, res) => {
    res.json(users);
});

// In-memory storage for exercise logs
let logs = [];

// Add a new exercise for a user
app.post("/api/users/:_id/exercises", (req, res) => {
    const userId = req.params._id.trim();
    const user = users.find((user) => user._id === userId);
    if (!user) return res.json({ error: "No user with that id found" });

    const duration = parseInt(req.body.duration, 10);
    if (isNaN(duration)) return res.json({ error: "Invalid duration" });

    const { description } = req.body;

    // Handle date; use current date if none provided
    let date;
    if (req.body.date) {
        date = new Date(req.body.date);
        if (isNaN(date.getTime())) return res.json({ error: "Invalid Date" });
    } else {
        date = new Date();
    }

    // Create exercise object; store date as string
    const exercise = { description, duration, date: date.toString() };

    // Store exercise with user ID and username
    logs.push({ ...exercise, _id: userId, username: user.username });

    // Return user object with exercise fields added
    res.json({ username: user.username, _id: userId, ...exercise });
});

// Get a user’s exercise logs with optional filters: from, to, limit
app.get("/api/users/:_id/logs", (req, res) => {
    const userId = req.params._id.trim();
    const user = users.find((user) => user._id == userId);
    if (!user) return res.json({ error: "No user with that id found" });

    // Parse query parameters for filtering
    const from = req.query.from ? new Date(req.query.from) : null;
    const to = req.query.to ? new Date(req.query.to) : null;
    const { limit } = req.query;

    // Filter logs for this user and by date range
    let userLogs = logs.filter((log) => {
        if (log._id !== userId) return false;

        const logDate = new Date(log.date);

        if (from && logDate < from) return false;
        if (to && logDate > to) return false;

        return true;
    });

    // Apply limit if provided
    if (limit) {
        userLogs = userLogs.slice(0, parseInt(limit));
    }

    // Format logs to include only the required fields and proper date string
    const log = userLogs.map((e) => ({
        description: e.description,
        duration: e.duration,
        date: new Date(e.date).toDateString(),
    }));

    // Return the user object with logs and count
    res.json({ username: user.username, _id: userId, count: log.length, log });
});

// Start server
app.listen(port, function () {
    console.log(`Listening on port ${port}`);
});
