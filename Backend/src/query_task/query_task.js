const pool = require("../config/BD");

const get = async (organization_id) => {
    const resultado = await pool.query(
        `SELECT t.id, t.title, t.completed, u.name FROM task AS t LEFT JOIN users AS u on t.user_id = u.id
            Where t.organization_id = $1
            `,
        [organization_id]
    ) // join explicito
    return resultado.rows;
}


const post = async (title, completed, id, organization_id) => {
    if (!title && !completed && !id && !organization_id) {
        return res.status(402).json({ message: "Ingrese Title Valido" })
    }
    //Aqui se crea tareas de task que estan conectadas con users, debido a user_id
    const resultado = await pool.query(
        "INSERT INTO task (title, completed, user_id, organization_id) VALUES($1, $2, $3, $4) RETURNING *",
        [title, completed, id, organization_id || null]
    );

    return resultado.rows;
    //Aqui es donde tu te puedes convertirte en el usuario y crear una tarea en postman
    // Por que la columna user_id cuando pones un valor PG sincroniza logicamente por la relacion ID y user_id  
}


const patch = async (id, title, completed, orgId) => {
    if (!id && !title && completed === null, !orgId) {
        return res.status(401).send(`Ingrese Id, Title , Completed`)
    }
    //Modifica Columna Title, Completed, Id
    const resultado = await pool.query(
        `UPDATE task 
        SET Title = COALESCE($1, title), 
        completed = COALESCE($2, completed)
        where id = $3 AND organization_id = $4
        RETURNING *`,
        [title, completed, id, orgId]
    )
    return resultado.rows;

}


const Delete = async (idTask, orgId, role, id) => {
    console.log("role:", role);
    console.log("usuario id:", id);
    console.log("organizacion id: ", orgId);

    if (!(idTask || orgId)) {
        throw new Error("Credenciales incorrectas");

    }

    const datosTask = await pool.query(
        `SELECT * FROM task where id = $1 `,
        [idTask]
    );
    console.log(datosTask.rows);
    const user = datosTask.rows[0];

    //verifica si el user_id coincide con el req.user.id para ver si es dueno
    const esDueno = user.user_id === id;
    // Verifica si dentro de req.user.role es 'admin' esto se ve en login
    const esAdmin = role === 'admin';

    console.log("es admin: ",esAdmin);
    console.log("es dueno: ", esDueno);

    if (!esDueno && !esAdmin) {
        throw new Error("No tienes permiso para eliminar una tarea");


    }
    const resultado = await pool.query(
        "DELETE FROM task WHERE id = $1 AND organization_id = $2 RETURNING *",
        [idTask, orgId]
    );
    if (resultado.rows === 0) {
        throw new Error("No hay tareas");

    }

    return resultado.rows;

}
module.exports = {
    get,
    post,
    patch,
    Delete

}