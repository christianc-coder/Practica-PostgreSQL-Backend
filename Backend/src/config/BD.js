 const { Pool } = require("pg"); // PostgreSQL
 require("dotenv").config();
 
 
 const pool = new Pool({
    database: process.env.DB_nombre,
    user: process.env.DB_usuario,
    password: process.env.DB_contrasena,
    port: process.env.DB_puerto,
    host: process.env.DB_host
});

module.exports = pool;