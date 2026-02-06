import { pool } from "../db.js";


//Obtener todos los usuarios
export const getsUsers = async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM users')
    console.log(rows);
    res.json(rows)
}

//Obtener un usuario por ID
export const getUserById = async (req, res) => {
    const { id } = req.params;

    const { rows } = await pool.query('SELECT * FROM users WHERE id = $1',
        [id]);

    if (rows.length === 0) {
        return res.status(404).json({ message: 'Usuario no encontrado' })
    }
    console.log(rows)
    res.json(rows);
}
//Crear usuario
export const createUser = async (req, res) => {
    const data = req.body

    const rows = await pool.query('INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *', [data.name, data.email])
    console.log(rows)

    return res.status(201).json({
        success: true,
        message: "Usuario creado exitosamente",
        data: rows.rows[0]
    });

    console.log(data)
}
//Eliminar usuario
export const deleteUser =  async (req, res) => {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]); // EL RETURNING es para mostrar el resultado elimando
    console.log(rowCount);
    if (rowCount === 0) {
        return res.status(404).json({
            success: false,
            message: `Usuario con ID ${id} no encontrado`
        });
    }
    // Éxito
    return res.json({
        success: true,
        message: 'Usuario eliminado exitosamente',
        id_eliminado: id
    });
}
//Editar usuario
export const editUser = async (req, res) => {
    // 1. Obtener y validar datos
    const data = req.body;
    const { id } = req.params;

    if (!data || !data.name || !data.email) {
        return res.status(400).json({
            message: "Enviar name y email en el body"
        });
    }

    // 2. Verificar existencia
    const check = await pool.query(
        'SELECT id FROM users WHERE id = $1',
        [id]
    );

    if (check.rows.length === 0) {
        return res.status(404).json({
            message: `Usuario con ID ${id} no encontrado`
        });
    }

    // 3. Actualizar
    const result = await pool.query(
        'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *',
        [data.name, data.email, id]
    );

    console.log("Actualizado:", result.rows[0]);

    // 4. Responder
    return res.json({
        success: true,
        message: "Usuario actualizado",
        user: result.rows[0]
    });
}