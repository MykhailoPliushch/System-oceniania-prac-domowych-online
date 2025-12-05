const express = require("express");
const cors = require("cors");
const multer = require("multer");
const db = require("./db");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({
  dest: "./uploads"
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.post("/submit", upload.single("file"), (req, res) => {
  const { student_name, comment } = req.body;
  const file = req.file ? `/uploads/${req.file.filename}` : null;

  db.run(
    `INSERT INTO homework (student_name, comment, file_path) VALUES (?, ?, ?)`,
    [student_name, comment, file],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, student_name, comment, file_path: file });
    }
  );
});
