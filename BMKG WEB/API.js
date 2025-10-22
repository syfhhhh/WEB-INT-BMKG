import express from "express";
import { db } from "./database.js";

const router = express.Router();

router.get("/:bidang", (req, res) => {
  const bidang = req.params.bidang;
  db.query("SELECT * FROM pegawai WHERE bidang = ?", [bidang], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

export default router;
