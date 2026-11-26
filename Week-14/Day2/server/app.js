import express from "express";
import {
  createRecord,
  getRecords
} from "./store.js";

export const app = express();

app.use(express.json());

// Login API
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === "admin" &&
    password === "admin123"
  ) {
    return res.json({
      success: true,
      token: "demo-token"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid username or password"
  });
});

// Authentication middleware
function authenticate(req, res, next) {
  const token = req.headers.authorization;

  if (token !== "Bearer demo-token") {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  next();
}

// Get all records
app.get("/api/records", authenticate, (req, res) => {
  res.json(getRecords());
});

// Create a record
app.post("/api/records", authenticate, (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  const record = createRecord(title, description);

  res.status(201).json(record);
});