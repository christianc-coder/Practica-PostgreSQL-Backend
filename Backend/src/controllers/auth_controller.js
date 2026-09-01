const { registerService, jwtLoggin } = require('../services/auth_services');
const { registerSchema } = require("../../schemas/shemas");
const asyncHandler = require("../utils/asyncHandler")

const register = asyncHandler( async (req, res) => {
    const { name, email, password, organization_name } = req.body;

        const val = registerSchema.parse({name, email, password, organization_name})
        const resultado = await registerService(val.name, val.email, val.password, val.organization_name);
        res.send(resultado)
    
});

const login = asyncHandler( async (req, res) => {
    const { email, password } = req.body

        const resultado = await jwtLoggin(email, password);
        res.status(201).send(resultado);
});


module.exports = {
    register,
    login,
};