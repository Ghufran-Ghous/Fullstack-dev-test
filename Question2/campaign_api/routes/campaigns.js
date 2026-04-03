const express = require("express");
const router = express.Router();
const pool = require("../db");
const auth = require("../middleware/auth");
const { validateCampaign } = require("../middleware/validate");

router.use(auth);

// GET all campaigns (filter/sort/pagination)
router.get("/", async (req, res) => {
  const { page = 1, limit = 10, sort = "id" } = req.query;
  const offset = (page - 1) * limit;

  const result = await pool.query(
    `SELECT * FROM campaigns 
     WHERE deleted_at IS NULL 
     ORDER BY ${sort} 
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );

  res.json(result.rows);
});

// GET single
router.get("/:id", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM campaigns WHERE id=$1 AND deleted_at IS NULL",
    [req.params.id]
  );

  if (!result.rows.length) return res.status(404).json({ error: "Not found" });

  res.json(result.rows[0]);
});

// CREATE
router.post("/", validateCampaign, async (req, res) => {
  const { name, budget, status, start_date, end_date } = req.body;

  const result = await pool.query(
    `INSERT INTO campaigns (name, budget, status, start_date, end_date)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [name, budget, status, start_date, end_date]
  );

  res.status(201).json(result.rows[0]);
});

// UPDATE
router.put("/:id", validateCampaign, async (req, res) => {
  const { name, budget, status, start_date, end_date } = req.body;

  const result = await pool.query(
    `UPDATE campaigns SET name=$1,budget=$2,status=$3,start_date=$4,end_date=$5,updated_at=NOW()
     WHERE id=$6 AND deleted_at IS NULL RETURNING *`,
    [name, budget, status, start_date, end_date, req.params.id]
  );

  res.json(result.rows[0]);
});

// SOFT DELETE
router.delete("/:id", async (req, res) => {
  await pool.query(
    "UPDATE campaigns SET deleted_at=NOW() WHERE id=$1",
    [req.params.id]
  );

  res.json({ message: "Deleted" });
});

module.exports = router;
