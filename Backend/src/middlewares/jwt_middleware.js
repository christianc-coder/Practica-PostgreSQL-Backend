const jwt = require('jsonwebtoken');
const pool = require('../config/BD')
const bcrypt = require('bcrypt')
require('dotenv').config

const jwtLoggin = async (req, res, next) => {
    const { password, email } = req.body;
    //se sacara al usuario de la base de datos con todos sus datos segun su email despues de registrarse
    const user = await pool.query(`
    SELECT * From users where email = $1`,
        [email]
    );

    const coincidencia = await bcrypt.compare(password, user.password);

    if (!coincidencia) {
        return res.status(402).send('Contraseña incorrecta')

    }

    const token = jwt.sign(
        { "id": user.id, "email": user.email },
        process.env.KEY_jwt,
        { expiresIn: '1h' }
    );

    res.status(201).json({ token: token });
};

module.exports = jwtLoggin;