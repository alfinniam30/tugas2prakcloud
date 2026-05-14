const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors({
    origin: "*"
}));
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "notesuser",
    password: "12345",
    database: "notes_app"
});

db.connect((err) => {
    if (err) {
        console.log("Database gagal connect");
        console.log(err);
    } else {
        console.log("Database connected");
    }
});


// GET semua notes
app.get("/notes", (req, res) => {
    db.query("SELECT * FROM notes", (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.json(result);
        }
    });
});


// POST tambah note
app.post("/notes", (req, res) => {
    const { judul, isi } = req.body;

    db.query(
        "INSERT INTO notes (judul, isi) VALUES (?, ?)",
        [judul, isi],
        (err, result) => {
            if (err) {
                res.send(err);
            } else {
                res.json({
                    message: "Note berhasil ditambah"
                });
            }
        }
    );
});


// PUT edit note
app.put("/notes/:id", (req, res) => {
    const { id } = req.params;
    const { judul, isi } = req.body;

    db.query(
        "UPDATE notes SET judul=?, isi=? WHERE id=?",
        [judul, isi, id],
        (err, result) => {
            if (err) {
                res.send(err);
            } else {
                res.json({
                    message: "Note berhasil diupdate"
                });
            }
        }
    );
});


// DELETE note
app.delete("/notes/:id", (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM notes WHERE id=?",
        [id],
        (err, result) => {
            if (err) {
                res.send(err);
            } else {
                res.json({
                    message: "Note berhasil dihapus"
                });
            }
        }
    );
});


app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});
