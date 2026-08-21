// backend/server.js — Main Express application
require("dotenv").config();

const express    = require("express");
const cors       = require("cors");
const rateLimit  = require("express-rate-limit");

const contactRoutes = require("./routes/contact");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Security & middleware ────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));

// Rate-limit the contact form: max 10 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a few minutes and try again." },
});

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/contact", contactLimiter, contactRoutes);

// Health-check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Backend running on http://localhost:${PORT}`);
  console.log(`    ENV: ${process.env.NODE_ENV || "development"}`);
});
