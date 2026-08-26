const {register, login} = require("../controllers/auth_controller");
const express = require('express');

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login)

module.exports = authRouter;

