const { registerService, jwtLoggin } = require('../services/auth_services');

const register = async (req, res) => {
    const { name, email, password, organization_id } = req.body;

    try {
        const resultado = await registerService(name, email, password, organization_id);
        res.send(resultado.rows)
    } catch (e) {
        console.error("error: ", e);
        res.status(402).json({ Message: "Error del lado del Servidor" });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body

    try {
        const resultado = await jwtLoggin(email, password);
        res.status(201).send(resultado);
    } catch (e) {
        console.error("error: ", e);
        res.status(400).json({ message: "Error de lado del servidor" })
    }
}


module.exports = {
    register,
    login,
};