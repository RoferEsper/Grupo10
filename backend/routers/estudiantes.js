const express = require('express');
const router = express.Router();
const {
  mostrarEstudiantes,
  mostrarEstudiante,
  crearEstudiante,
  actualizarEstudiante,
  eliminarEstudiante
} = require('../controllers/estudiantes.js');

router.get('/estudiantes', mostrarEstudiantes);
router.get('/estudiantes/:id', mostrarEstudiante);
router.post('/estudiantes', crearEstudiante);
router.put('/estudiantes/:id', actualizarEstudiante);
router.delete('/estudiantes/:id', eliminarEstudiante);

module.exports = router;