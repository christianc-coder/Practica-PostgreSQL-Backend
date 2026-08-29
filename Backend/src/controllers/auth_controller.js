const { registerService, jwtLoggin } = require('../services/auth_services');
const { registerSchema } = require("../schemas/shemas")

const register = async (req, res, next) => {
    const { name, email, password, organization_name } = req.body;

    try {
        const val = registerSchema.parse({name, email, password, organization_name})
        const resultado = await registerService(val.name, val.email, val.password, val.organization_name);
        res.send(resultado)
    } catch (e) {
       next(e);
    }
};

const login = async (req, res) => {
    const { email, password } = req.body

    try {
        const resultado = await jwtLoggin(email, password);
        res.status(201).send(resultado);
    } catch (e) {
        console.log("Error:" , e);
        res.status(e.status).json({ message: e.message });
    }
}


module.exports = {
    register,
    login,
};