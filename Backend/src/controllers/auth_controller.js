const {registerService} = require('../services/auth_services');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const resultado = await registerService(name, email, password);
        console.log(resultado.rows);
        res.send(resultado.rows)
    } catch (err) {
        console.error("Error consola: "+ err);
        res.status(402).json({ Message: "Error del lado del Servidor" });
    }



};

module.exports = register;