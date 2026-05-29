import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";

const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("cotizaciones.db");

db.run(`
    CREATE TABLE IF NOT EXISTS cotizaciones(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        correo TEXT,
        producto TEXT
    )
`);

app.post("/cotizacion", (req, res) => {

    const { nombre, correo, producto } = req.body;

    const sql = `
        INSERT INTO cotizaciones(nombre, correo, producto)
        VALUES(?,?,?)
    `;

    db.run(sql, [nombre, correo, producto], function(err){

        if(err){

            console.log(err);

            return res.status(500).json({
                mensaje: "Error al guardar"
            });
        }

        res.json({
            mensaje: "Cotización guardada correctamente"
        });

    });

});

app.get("/cotizaciones", (req, res) => {

    db.all(
        "SELECT * FROM cotizaciones",
        [],
        (err, rows) => {

            if(err){

                return res.status(500).json({
                    error: err.message
                });

            }

            res.json(rows);

        }
    );

});

app.listen(3000, () => {

    console.log("Servidor corriendo en puerto 3000");

});