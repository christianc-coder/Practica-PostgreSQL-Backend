const express = require("express");
const cors = require("cors");
const app = express();
const { verifyJWT } = require('./middlewares/jwt_middleware');
const { get, post, patch, Delete, invitarUsuario, infoMe } = require("./query_task/query_task");
const { postSchema } = require("../schemas/shemas");
const adminMiddleware = require("./middlewares/admin_middleware");
const errorMiddleware = require("./middlewares/error_middleware");
const asyncHandler = require("./utils/asyncHandler");
const authRoutes = require('./routes/auth_users');
app.use(express.json());
app.use(cors()); // Cors

app.use('/auth', authRoutes);

app.use(verifyJWT);

// Ejercios CRUD con PostgreSQL
app.get("/task", asyncHandler(async (req, res) => {
    const { organization_id } = req.user;

    const task = await get(organization_id);
    res.status(201).send(task);

}));

app.post("/task", asyncHandler( async (req, res) => {
    const { title, completed } = req.body;
    const { id } = req.user;
    const orgId = req.user.organization_id;

    const val = postSchema.parse({ title, completed, id, orgId });
    const addTask = await post(val.title, val.completed, val.id, val.orgId)
    res.status(201).send(addTask);

}));

app.patch("/task/:id", asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;
    const orgId = req.user.organization_id;

    const updateTask = await patch(id, title, completed, orgId);
    res.status(201).send(updateTask);

}));

app.delete("/task/:id", asyncHandler(async (req, res) => {
    const idTask = req.params.id;
    const orgId = req.user.organization_id;
    const { role, id } = req.user;

    const deleteTask = await Delete(idTask, orgId, role, id);
    res.status(201).send(deleteTask);

}));

app.post("/organizations/invite", adminMiddleware, asyncHandler( async (req, res) => {
    const nameUser = req.body.name;
    const organizacionAdmin = req.user.organization_id;
    const val = 
    console.log(nameUser, organizacionAdmin);

    const resultado = await invitarUsuario(nameUser, organizacionAdmin);
    res.send(201).json({ message: resultado })
}));

app.get("/me", asyncHandler( async (req, res)  => {
    const resultado = await infoMe(req.user.id)
    res.status(201).json(resultado);

}));

app.use(errorMiddleware);

module.exports = app;