import { useEffect, useState } from "react";
import axios from "axios";
import {
  ENDPOINTS,
  URL_ESTUDIANTES,
  URL_CURSOS,
  URL_INSCRIPCIONES,
  URL_CURSOS_CON_ESTUDIANTES
} from "../endpoints/endpoints";

export const Home = () => {
  const [estudiantes, setEstudiantes] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [inscripciones, setInscripciones] = useState([]);
  const [cursosEstudiantes, setCursosEstudiantes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async (url, setter, errorMsg) => {
      try {
        const res = await axios.get(ENDPOINTS + url);
        setter(res.data);
      } catch (err) {
        setError(errorMsg);
        console.error(err);
      }
    };
    fetchData(URL_ESTUDIANTES, setEstudiantes, "Error al obtener los estudiantes");
    fetchData(URL_CURSOS, setCursos, "Error al obtener los cursos");
    fetchData(URL_INSCRIPCIONES, setInscripciones, "Error al obtener las inscripciones");
    fetchData(URL_CURSOS_CON_ESTUDIANTES, setCursosEstudiantes, "Error al obtener cursos con estudiantes");
  }, []);

  return (
    <div>
      <h1>Estudiantes</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((estudiante) => (
            <tr key={estudiante.id_estudiante}>
              <td>{estudiante.nombre}</td>
              <td>{estudiante.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1>Cursos</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          {cursos.map((curso) => (
            <tr key={curso.id_curso}>
              <td>{curso.nombre}</td>
              <td>{curso.descripcion}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1>Inscripciones</h1>
      <table border="1">
        <thead>
          <tr>
            <th>ID Estudiante</th>
            <th>ID Curso</th>
            <th>Fecha Inscripción</th>
          </tr>
        </thead>
        <tbody>
          {inscripciones.map((insc) => (
            <tr key={insc.id_inscripcion}>
              <td>{insc.id_estudiante}</td>
              <td>{insc.id_curso}</td>
              <td>{insc.fecha_inscripcion}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1>Cursos con Estudiantes</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Curso</th>
            <th>Descripción</th>
            <th>Estudiante</th>
            <th>Email</th>
            <th>Fecha Inscripción</th>
          </tr>
        </thead>
        <tbody>
          {cursosEstudiantes.map((row, idx) => (
            <tr key={idx}>
              <td>{row.nombre_curso}</td>
              <td>{row.descripcion}</td>
              <td>{row.nombre_estudiante || "-"}</td>
              <td>{row.email || "-"}</td>
              <td>{row.fecha_inscripcion || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {error && <p>{error}</p>}
    </div>
  );
}