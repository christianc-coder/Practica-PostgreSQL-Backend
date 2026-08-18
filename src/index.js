const express = require("express");
const app = express();
const { Pool } = require("pg"); // PostgreSQL
require("dotenv").config(); // Invoca el archivo.env

const pool = new Pool({
    database: process.env.DB_nombre,
    user: process.env.DB_usuario,
    password: process.env.DB_contrasena,
    port: process.env.DB_puerto,
    host: process.env.DB_host
});
app.use(express.json());

console.log("Base de datos", process.env.DB_nombre)



app.get("/", (req, res) => {
    pool.query('SELECT * from task')
        .then((Q) => res.send(Q))
        .catch((err) => {
            res.status(402).send('No existen datos')
            console.log(err)
        });
    
});



module.exports.aplicacion = app;