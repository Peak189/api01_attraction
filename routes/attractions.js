import express from "express";
import { db } from "../db.js";

const router = express.Router();

// GET all
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM attractions");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM attractions WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const { name, detail, coverimage, likes } = req.body;

    const [result] = await db.query(
      "INSERT INTO attractions (name, detail, coverimage, likes) VALUES (?, ?, ?, ?)",
      [name, detail, coverimage, likes || 0]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      detail,
      coverimage,
      likes: likes || 0
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  try {
    const { name, detail, coverimage, likes } = req.body;

    const [result] = await db.query(
      "UPDATE attractions SET name=?, detail=?, coverimage=?, likes=? WHERE id=?",
      [name, detail, coverimage, likes, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.status(200).json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM attractions WHERE id=?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Not found" });
    }

    res.status(200).json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;