const express = require('express');
const router = express.Router();
const {
  mostrarCursos,
  mostrarCurso,
  crearCurso,
  actualizarCurso,
  eliminarCurso,
  cursosConEstudiantes // nuevo controlador
} = require('../controllers/cursos.js');

router.get('/cursos', mostrarCursos);
router.get('/cursos/:id', mostrarCurso);
router.post('/cursos', crearCurso);
router.put('/cursos/:id', actualizarCurso);
router.delete('/cursos/:id', eliminarCurso);
router.get('/cursos-con-estudiantes', cursosConEstudiantes);

module.exports = router;
