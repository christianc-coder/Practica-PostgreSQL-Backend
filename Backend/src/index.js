const express = require("express");
const cors = require("cors");
const app = express();
const { verifyJWT } = require('./middlewares/jwt_middleware');
const authRoutes = require('./routes/auth_users');
const { get, post, patch, Delete } = require("./query_task/query_task");


app.use(express.json());

app.use('/auth', authRoutes);



//no en la que cae el usuario
app.use(cors()); // Cors
app.use(verifyJWT);


// Ejercios CRUD con PostgreSQL
app.get("/task", async (req, res) => {
    const { organization_id } = req.user;

    try {
        const task = await get(organization_id);
        res.status(201).send(task);

    } catch (e) {
        console.error('error: ', e)
        res.status(400).send({ message: 'Datos enviados incorrectos' })
    }

});

//si

app.post("/task", async (req, res) => {

    const { title, completed } = req.body;
    const { organization_id, id } = req.user;

    try {
        const addTask = await post(title, completed, id, organization_id)
        res.status(201).send(addTask);
    } catch (e) {
        console.error('error: ', e)
        res.status(400).send({ message: 'Datos enviados incorrectos' })

    }

});

app.patch("/task/:id", async (req, res) => {

    const { id } = req.params;
    const { title, completed } = req.body;
    const orgId = req.user.organization_id;

    try {
        const updateTask = await patch(id, title, completed, orgId);
        res.status(201).send(updateTask);

    } catch (e) {
        console.error('error: ', e)
        res.status(400).send({ message: 'Datos enviados incorrectos' })
    }
});

app.delete("/task/:id", async (req, res) => {
    const idTask = req.params.id ;
    const orgId = req.user.organization_id;
    const {role, id} = req.user;

    try {
        const deleteTask = await Delete(idTask, orgId, role, id);
        res.status(201).send(deleteTask);
    } catch (e) {
        console.error('error: ', e)
        res.status(400).send({ message: 'Datos enviados incorrectos' })
    }

});



module.exports = app;