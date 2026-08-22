const express = require("express");
const cors = require("cors");
const app = express();
const pool = require("./config/BD"); // PostgreSQL
const jwtLoggin = require('./middlewares/jwt_middleware');
const register = require('./controllers/auth_controller');
 // Invoca el archivo.env

const authRoutes = require('./routes/auth_users');

authRoutes.post("/register", register);
authRoutes.post("/login", jwtLoggin);

//poner un middleware!!

//no en la que cae el usuario
app.use(cors()); // Cors
app.use(express.json());



// Ejercios CRUD con PostgreSQL
app.get("/task", (req, res) => {
    pool.query(
        `SELECT Task.id, Task.title, Task.completed, users.name as Nombres,
         users.email as Emails FROM Task
         LEFT join users on users.id = Task.user_id`) // join explicito
        .then((Q) => {
            res.send(Q.rows)
            console.log(Q.rows)
        })
        .catch((err) => {
            res.status(402).send('No existen datos')
            console.log(err)
        });

});

app.post("/task", async (req, res) => {

    const title = req.body.title;
    const completed = req.body.completed;
    const usuarioId = req.body.user;

    if (!title && !completed) {
        return res.status(402).json({ message: "Ingrese Title Valido" })
    }
//Aqui se crea tareas de task que estan conectadas con users, debido a user_id
    const resultado = await pool.query(
        "INSERT INTO task (title, completed, user_id) VALUES($1, $2, $3) RETURNING *",
        [title, completed , usuarioId || null]
    ); //Aqui es donde tu te puedes convertirte en el usuario y crear una tarea en postman
    // Por que la columna user_id cuando pones un valor PG sincroniza logicamente por la relacion ID y user_id

    console.log(resultado.rows);
    res.status(201).send(resultado.rows);

});

app.patch("/task/:id", async (req, res) => {

    const { id } = req.params;
    const { title, completed } = req.body;

    if (!id && !title && completed === null) {
        return res.status(401).send(`Ingrese Id, Title , Completed`)
    }
    //Modifica Columna Title, Completed, Id
    const resultado = await pool.query(
        `UPDATE task 
        SET Title = COALESCE($1, title), 
        completed = COALESCE($2, completed)
        where id = $3 
        RETURNING *`,
        [title, completed, id]
    )

    console.log(resultado.rows);
    res.status(201).send(resultado.rows)

});

app.delete("/task/:id", async (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(404).send({ message: "Ingrese un Id Valido" })
    }
    const resultado = await pool.query(
        "DELETE FROM task WHERE Id = $1 RETURNING *",
        [id]
    );
    if (resultado.rows == 0) {
        return res.status(404).json({ "message": "Tarea no encontrada" })
    }
    console.log(resultado.rows);
    res.status(201).send(resultado.rows)

});


app.use('/auth', authRoutes);

module.exports = app;