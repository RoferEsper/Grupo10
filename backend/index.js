const express = require('express');
const mysql = require('mysql2');

const estudiantes = require('./routers/estudiantes.js');
const cursos = require('./routers/cursos.js');
const inscripciones = require('./routers/inscripciones.js');

const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

app.use('/', estudiantes);
app.use('/', cursos);
app.use('/', inscripciones);


app.get('/', (req,res) => {
    res.send('API de institución educativa');
});

app.listen(8000, () =>{
    console.log('Servidor corriendo en el puerto 8000')
});