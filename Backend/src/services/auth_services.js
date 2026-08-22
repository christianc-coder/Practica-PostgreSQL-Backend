const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const pool = require("../config/BD");
const registerService = async (name, email, password) => {

    if(!name && !email && !password){
        throw new Error("Ingrese caracteres Validos");
    }
    const passwordCrypt = await bcrypt.hash(password, 10);

    const resultado = await pool.query(`
        INSERT INTO users (name, email, password)
        VALUES($1, $2, $3) RETURNING id, name, email
        `,
        [name, email, passwordCrypt]
      );
  
         return resultado;
    }




module.exports = {
    registerService
}