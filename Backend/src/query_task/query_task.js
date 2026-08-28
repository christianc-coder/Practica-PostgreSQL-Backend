const pool = require("../config/BD");
const AppError = require("../utils/classError");

const get = async (organization_id) => {
    const resultado = await pool.query(
        `SELECT t.id, t.title, t.completed, u.name FROM task AS t LEFT JOIN users AS u on t.user_id = u.id
            Where t.organization_id = $1
            `,
        [organization_id]
    ) // join explicito
    return resultado.rows;
}


const post = async (title, completed, id, orgId) => {

    if (!id && !title && completed === null, !orgId) {
        throw new AppError("Error Ingrese los datos correspondientes", 400);

    }

    const taskMax = await pool.query(
        `SELECT plans.max_tasks as maximaTask FROM organizations JOIN plans ON organizations.plan_id = plans.id 
         WHERE organizations.id = $1`,
        [orgId]
    );

    console.log("Tareas maximas: ", taskMax.rows[0].maximatask);
    const { maximatask } = taskMax.rows[0];

    const countTask = await pool.query(
        `SELECT COUNT(id) AS count FROM task WHERE organization_id = $1`,
        [orgId]
    )

    console.log("total de tareas: ", countTask.rows[0].count);
    const totalTask = Number(countTask.rows[0].count);

    if (totalTask >= maximatask) {
        throw new AppError("Usted alcanzo elimite de tareas del plan gratuito", 402)
    }
    //Aqui se crea tareas de task que estan conectadas con users, debido a user_id
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const resultado = await client.query(
            "INSERT INTO task (title, completed, user_id, organization_id) VALUES($1, $2, $3, $4) RETURNING *",
            [title, completed, id, orgId || null]
        );

        await client.query(`
        UPDATE organizations SET task_used = task_used + 1 WHERE id = $1`,
            [orgId]
        );

        await client.query("COMMIT");

        return resultado.rows;

    } catch (e) {
        await client.query("ROLLBACK")
        console.error("Error de post client.query: ", e)

    } finally {
        client.release();
    }
    //Aqui es donde tu te puedes convertirte en el usuario y crear una tarea en postman
    // Por que la columna user_id cuando pones un valor PG sincroniza logicamente por la relacion ID y user_id  
}


const patch = async (id, title, completed, orgId) => {
    if (!id && !title && completed === null, !orgId) {
        throw new AppError("Error Ingrese los datos correspondientes", 400);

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

    console.log("es admin: ", esAdmin);
    console.log("es dueno: ", esDueno);

    if (!esDueno && !esAdmin) {
        throw new AppError("No tienes permisos para eliminar una tarea", 403);


    }
    const resultado = await pool.query(
        "DELETE FROM task WHERE id = $1 AND organization_id = $2 RETURNING *",
        [idTask, orgId]
    );
    if (resultado.rows === 0) {
        throw new AppError("No hay tareas", 404);

    }

    return resultado.rows;

}
module.exports = {
    get,
    post,
    patch,
    Delete

}