// backend/routes/contact.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const pool = require("../db");

const router = express.Router();

// ── Validation rules ────────────────────────────────────────────────────────
const validateContact = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ max: 100 }).withMessage("Name too long"),

  body("email")
    .trim()
    .isEmail().withMessage("Valid email is required")
    .normalizeEmail(),

  body("subject")
    .trim()
    .notEmpty().withMessage("Subject is required")
    .isLength({ max: 200 }).withMessage("Subject too long"),

  body("message")
    .trim()
    .notEmpty().withMessage("Message is required")
    .isLength({ max: 2000 }).withMessage("Message too long (max 2000 chars)"),
];

// ── POST /api/contact ────────────────────────────────────────────────────────
router.post("/", validateContact, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ error: "Validation failed", details: errors.array() });
  }

  const { name, email, subject, message } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [name, email, subject, message]
    );

    return res.status(201).json({
      success: true,
      message: "Message received! I'll get back to you soon.",
      id: result.rows[0].id,
      received_at: result.rows[0].created_at,
    });
  } catch (err) {
    console.error("DB error on contact insert:", err.message);
    return res.status(500).json({ error: "Server error. Please try again later." });
  }
});

// ── GET /api/contact  (list all messages — protect this in production!) ─────
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, subject,
              LEFT(message, 120) AS preview,
              is_read, created_at
       FROM contact_messages
       ORDER BY created_at DESC`
    );
    return res.json({ count: result.rowCount, messages: result.rows });
  } catch (err) {
    console.error("DB error on contact list:", err.message);
    return res.status(500).json({ error: "Server error." });
  }
});

// ── PATCH /api/contact/:id/read  (mark as read) ──────────────────────────────
router.patch("/:id/read", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `UPDATE contact_messages SET is_read = TRUE WHERE id = $1 RETURNING id`,
      [id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Message not found" });
    return res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    return res.status(500).json({ error: "Server error." });
  }
});

// ── DELETE /api/contact/:id ──────────────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      `DELETE FROM contact_messages WHERE id = $1 RETURNING id`,
      [id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Message not found" });
    return res.json({ success: true, deleted_id: result.rows[0].id });
  } catch (err) {
    return res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
