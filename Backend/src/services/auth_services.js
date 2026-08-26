const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const pool = require("../config/BD");
require('dotenv').config

const registerService = async (name, email, password, organization_id) => {

    if (!name && !email && !password, !organization_id) {
        throw new Error("Todos los campos son obligatorios");
    }
    const passwordCrypt = await bcrypt.hash(password, 10);

    const resultado = await pool.query(`
        INSERT INTO users (name, email, password, organization_id)
        VALUES($1, $2, $3, $4) RETURNING id, name, email, organization_id
        `,
        [name, email, passwordCrypt, organization_id]
    );

    return resultado;
}

const jwtLoggin = async (email, password) => {

    //se sacara al usuario de la base de datos con todos sus datos segun su email despues de registrarse
    const userList = await pool.query(`
    SELECT * From users where email = $1`,
        [email]
    );
    const user = userList.rows[0];

    if (user.length === 0) {
        throw new Error("Credenciales Invalidas");

    }

    const coincidencia = await bcrypt.compare(password, user.password);

    if (!coincidencia) {
        return res.status(402).send('Credenciales Invalidas')

    }

    const token = JWT.sign(
        {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "organization_id": user.organization_id
        },
        process.env.KEY_jwt,
        { expiresIn: '15h' }
    );

    return ({
        id:`saludos ${user.name} con id: ${user.id}`,
        token: token
    });

    
};



module.exports = {
    registerService,
    jwtLoggin
}