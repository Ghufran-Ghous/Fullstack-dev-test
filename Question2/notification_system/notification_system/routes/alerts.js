const express = require("express");
const router = express.Router();
const pool = require("../db");

// get all alerts
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM alerts ORDER BY created_at DESC");
  res.json(result.rows);
});

// mark as read
router.put("/:id/read", async (req, res) => {
  await pool.query("UPDATE alerts SET is_read=true WHERE id=$1", [req.params.id]);
  res.json({ message: "Marked as read" });
});

module.exports = router;
