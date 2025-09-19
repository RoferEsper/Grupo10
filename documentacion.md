# Creacion de Frontend

1. Abrimos la terminal: crl + j
2. Nos posicionamos en la carpeta raiz
3. Creamos el proyecto con vite: npm create vite@latest
4. Creamos la carpeta frontend --> Project name: frontend
5. Selecionamos el framework --> Select a framework: React
6. Selecionamos la variante --> Select a variant: JavaScript
7. Nos posicionamos en la carpeta frontend: cd .\frontend\
8. Instalamos los paquetes del fronted: npm i
9. Instalamos las dependecias necesarias: npm i axios react-router-dom
10. Adentro de la carpeta src hacemos lo siguiente:
11. Creamos la carpeta pages
12. Creamos la carpeta components
13. Creamos la carpeta endpoints
14. Creamos la carpeta routers
15. Creamos la carpeta styles

# Creacion de Backend

1. Creamos la carpeta backend en la carpeta raiz
1. Nos posicionamos en la carpeta backend: cd ..\backend\
2. Instalamos los paquetes del backend: npm init -y
3. Instalamos las dependecias necesarias: npm i cors express nodemon mysql2
4. Adentro de la carpeta backend hacemos lo siguiente:
5. Creamos la carpeta config
6. Creamos la carpeta controllers
7. Creamos la carpeta routers
8. Creamos el archivo index.js

# Creacion de Base de datos

1. Abrimos el MySql Workbench
2. Ingresamos la contraseña del usuario root para acceder
3. Posicionados en la Query 1 ejecutamos lo siguientes comandos:
4. Creamos la base de datos:

create database administracion_educativa;

5. Usamos o selecionamos la base de datos:

use administracion_educativa;

6. Creamos la tabla cursos con la clave primaria y atributos:

create table cursos (
	id_curso int primary key auto_increment,
    nombre varchar(100) not null,
    descripcion varchar(250) not null
);

7. Creamos la tabla estudiantes con la clave primaria y atritubos:

create table estudiantes (
	id_estudiante int primary key auto_increment,
    nombre varchar(100) not null,
    email varchar(100) not null
);

8. Creamos la tabla inscripciones con las clave primaria, foraneas y atributos:

create table inscripciones (
	id_inscripcion int primary key auto_increment,
    id_estudiante int,
    id_curso int,
    fecha_inscripcion date not null,
    foreign key (id_estudiante) references estudiantes (id_estudiante),
    foreign key (id_curso) references cursos (id_curso)
);

# Insertamos datos a la base de datos

1. ingresamos datos en la tabla estudiantes:

insert into estudiantes (nombre, email) values
('Juan Pérez', 'juan.perez@example.com'),
('María González', 'maria.gonzalez@example.com'),
('Carlos López', 'carlos.lopez@example.com'),
('Ana Rodríguez', 'ana.rodriguez@example.com'),
('Pedro Martínez', 'pedro.martinez@example.com');

2. ingresamos datos en la tabla cursos:

insert into cursos (nombre, descripcion) values
('Matemáticas Avanzadas', 'Curso de matemáticas para estudiantes avanzados'),
('Física Básica', 'Introducción a la física'),
('Programación en Python', 'Aprende a programar con Python'),
('Química Orgánica', 'Estudio de la química orgánica'),
('Historia del Arte', 'Recorrido por la historia del arte');

3. ingresamos datos en la tabla inscripciones:

insert into inscripciones (id_estudiante, id_curso, fecha_inscripcion) values
(1, 1, '2023-01-15'),
(1, 3, '2023-02-01'),
(2, 2, '2023-01-20'),
(3, 1, '2023-02-10'),
(4, 4, '2023-03-01'),
(5, 5, '2023-03-15'),
(2, 3, '2023-04-01'),
(3, 2, '2023-04-10');

