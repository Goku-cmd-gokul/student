const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student",
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

// GET students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});

// ADD student
app.post("/students", (req, res) => {
  const { name, email, course } = req.body;

  const sql =
    "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";

  db.query(sql, [name, email, course], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Student Added");
    }
  });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Student Deleted");
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});