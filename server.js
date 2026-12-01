
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Connect SQLite database
const db = require("./config/database");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Zaika Food Ordering App!");
});

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Zaika Backend and SQLite Database Working!"
  });
});

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Get all users (development testing only)
app.get("/api/users", (req, res) => {
  try {
    const users = db.prepare(
      "SELECT id, name, email, phone, role FROM users"
    ).all();

    res.json(users);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("      ZAIKA FOOD DELIVERY");
  console.log("--------------------------------");
  console.log(`Server running: http://localhost:${PORT}`);
  console.log("SQLite database connected");
  console.log("--------------------------------");
});
