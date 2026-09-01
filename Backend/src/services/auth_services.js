const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const pool = require("../config/BD");
require('dotenv').config

const registerService = async (name, email, password, organization_name) => {

    if (!name && !email && !password, !organization_name) {
        throw new Error("Todos los campos son obligatorios");
    }
    const passwordCrypt = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {

        await client.query("BEGIN");

        const NewOrgId = await client.query(`
        INSERT INTO organizations (organization_name) VALUES($1) RETURNING id`,
            [organization_name]
        );
        console.log("id de la organizacion: ", NewOrgId.rows[0])
        const orgId = NewOrgId.rows[0].id;

        //crea nuevo usuario 
        const resultado = await client.query(`
        INSERT INTO users (name, email, password, organization_id)
        VALUES($1, $2, $3, $4) RETURNING id, name, email, organization_id
        `,
            [name, email, passwordCrypt, orgId]
        );

        console.log( "id user:" , resultado.rows[0].id)
        const userId = resultado.rows[0].id
        const usuarioAdmin =  await client.query(
            `UPDATE users SET role = 'admin' WHERE id = $1 RETURNING *` ,
            [userId]
        );

        const nameUser = usuarioAdmin.rows[0].name

        await client.query("COMMIT");

        console.log()

        return(`Usuario ${nameUser} registrado exitosamente!`)

    } catch (e) {

        await client.query("ROLLBACK");
        console.error("error en post: ", e)

    } finally {

        client.release();
    }
  
}

const jwtLoggin = async (email, password) => {

    //se sacara al usuario de la base de datos con todos sus datos segun su email despues de registrarse
    const userList = await pool.query(`
    SELECT * From users where email = $1`,
        [email]
    );
    //esos datos sirven para para que jwt los use y los guarde en el token
    const user = userList.rows[0];

    if (user.length === 0) {
        throw new Error("Credenciales Invalidas", 400);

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
        id: `saludos ${user.name} con id: ${user.id}`,
        token: token
    });


};



module.exports = {
    registerService,
    jwtLoggin
}