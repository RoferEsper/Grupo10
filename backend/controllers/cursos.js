const { connection } = require('../config/database.js');

// Mostrar todos los cursos
const mostrarCursos = (req, res) => {
    connection.query('SELECT * FROM cursos', (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener los cursos' });
        }
        res.json(results);
    });
}

// Mostrar un curso por ID
const mostrarCurso = (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM cursos WHERE id_curso = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener el curso' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.json(results[0]);
    });
}

// Crear un nuevo curso
const crearCurso = (req, res) => {
    const { nombre, descripcion } = req.body;
    connection.query('INSERT INTO cursos (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al crear el curso' });
        }
        res.json({ message: 'Curso creado con éxito', id: results.insertId });
    });
}

// Actualizar un curso
const actualizarCurso = (req, res) => {
    const id = req.params.id;
    const { nombre, descripcion } = req.body;
    connection.query('UPDATE cursos SET nombre = ?, descripcion = ? WHERE id_curso = ?', [nombre, descripcion, id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al actualizar el curso' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.json({ message: 'Curso actualizado con éxito' });
    });
}

// Eliminar un curso
const eliminarCurso = (req, res) => {
    const id = req.params.id;
    connection.query('DELETE FROM cursos WHERE id_curso = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al eliminar el curso' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' });
        }
        res.json({ message: 'Curso eliminado con éxito' });
    });
}

// Mostrar cursos con estudiantes inscriptos
const cursosConEstudiantes = (req, res) => {
    const sql = `
        SELECT 
            cursos.id_curso,
            cursos.nombre AS nombre_curso,
            cursos.descripcion,
            estudiantes.id_estudiante,
            estudiantes.nombre AS nombre_estudiante,
            estudiantes.email,
            inscripciones.fecha_inscripcion
        FROM cursos
        LEFT JOIN inscripciones ON cursos.id_curso = inscripciones.id_curso
        LEFT JOIN estudiantes ON inscripciones.id_estudiante = estudiantes.id_estudiante
        ORDER BY cursos.id_curso, estudiantes.id_estudiante
    `;
    connection.query(sql, (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener los cursos con estudiantes' });
        }
        res.json(results);
    });
}

module.exports = {
    mostrarCursos,
    mostrarCurso,
    crearCurso,
    actualizarCurso,
    eliminarCurso,
    cursosConEstudiantes
};
