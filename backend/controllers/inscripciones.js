const { connection } = require('../config/database.js');

// Mostrar todas las inscripciones
const mostrarInscripciones = (req, res) => {
    connection.query('SELECT * FROM inscripciones', (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener las inscripciones' });
        }
        res.json(results);
    });
}

// Mostrar una inscripción por ID
const mostrarInscripcion = (req, res) => {
    const id = req.params.id;
    connection.query('SELECT * FROM inscripciones WHERE id_inscripcion = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al obtener la inscripción' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'Inscripción no encontrada' });
        }
        res.json(results[0]);
    });
}

// Crear una nueva inscripción
const crearInscripcion = (req, res) => {
    const { id_estudiante, id_curso, fecha_inscripcion } = req.body;
    connection.query(
        'INSERT INTO inscripciones (id_estudiante, id_curso, fecha_inscripcion) VALUES (?, ?, ?)',
        [id_estudiante, id_curso, fecha_inscripcion],
        (error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al crear la inscripción' });
            }
            res.json({ message: 'Inscripción creada con éxito', id: results.insertId });
        }
    );
}

// Actualizar una inscripción
const actualizarInscripcion = (req, res) => {
    const id = req.params.id;
    const { id_estudiante, id_curso, fecha_inscripcion } = req.body;
    connection.query(
        'UPDATE inscripciones SET id_estudiante = ?, id_curso = ?, fecha_inscripcion = ? WHERE id_inscripcion = ?',
        [id_estudiante, id_curso, fecha_inscripcion, id],
        (error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al actualizar la inscripción' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Inscripción no encontrada' });
            }
            res.json({ message: 'Inscripción actualizada con éxito' });
        }
    );
}

// Eliminar una inscripción
const eliminarInscripcion = (req, res) => {
    const id = req.params.id;
    connection.query('DELETE FROM inscripciones WHERE id_inscripcion = ?', [id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: 'Error al eliminar la inscripción' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Inscripción no encontrada' });
        }
        res.json({ message: 'Inscripción eliminada con éxito' });
    });
}

module.exports = {
    mostrarInscripciones,
    mostrarInscripcion,
    crearInscripcion,
    actualizarInscripcion,
    eliminarInscripcion
};
