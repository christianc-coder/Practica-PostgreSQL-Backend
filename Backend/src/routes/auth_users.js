const register = require("../controllers/auth_controller");
const express = require('express');
const bcrypt = require('bcrypt');

const routes = express.Router();

routes.post("/register", register);

module.exports = routes;

