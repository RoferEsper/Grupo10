const express = require('express');
const router = express.Router();
const {
  mostrarInscripciones,
  mostrarInscripcion,
  crearInscripcion,
  actualizarInscripcion,
  eliminarInscripcion
} = require('../controllers/inscripciones.js');

router.get('/inscripciones', mostrarInscripciones);
router.get('/inscripciones/:id', mostrarInscripcion);
router.post('/inscripciones', crearInscripcion);
router.put('/inscripciones/:id', actualizarInscripcion);
router.delete('/inscripciones/:id', eliminarInscripcion);

module.exports = router;
