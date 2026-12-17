# Gestor de Proyectos, Equipos y Tareas (Stack MERN)

## Presentación del Proyecto
Desarrollé este proyecto como entrega para el examen final de la materia **Aplicaciones Híbridas** (Escuela Da Vinci). Se trata de una aplicación web construida con el stack **MERN** (**MongoDB**, **Express**, **React.js** y **Node.js**).

El objetivo del sistema es facilitar la gestión y organización del trabajo en equipo. Permite el registro de usuarios, la conformación de equipos de trabajo asignando miembros registrados, la creación de proyectos vinculados a dichos equipos y la administración de tareas por proyecto, permitiendo actualizar sus estados (Pendiente, En curso, Cerrado).

La aplicación cuenta con una arquitectura desacoplada:
- **Backend:** API REST desarrollada con Node.js y Express, conectada a MongoDB mediante Mongoose. Para la seguridad se implementó autenticación con JSON Web Tokens (JWT) en rutas protegidas y encriptación de contraseñas con bcrypt.
- **Frontend:** SPA (Single Page Application) desarrollada en React con Vite, utilizando React Router DOM para la navegación entre vistas y Bootstrap para los estilos y la interfaz de usuario.

## Alumno
- **Andrés Tombel**

---

## Estructura del Proyecto

El repositorio se encuentra dividido en dos carpetas principales:

- **`backend/`**: Servidor y API REST organizada por capas para mantener el código claro y modular:
  - `models/`: Esquemas de Mongoose para las colecciones (User, Team, Project, Task).
  - `routes/`: Definición de rutas y endpoints de la API.
  - `middlewares/`: Middleware para la verificación y validación del token JWT.
  - `controllers/`: Manejo de peticiones HTTP, validaciones de entrada y respuestas en formato JSON.
  - `services/`: Lógica de negocio y consultas a la base de datos (resolución de relaciones con `.populate()` e integridad referencial en cascada).
- **`frontend/`**: Cliente desarrollado en React, estructurado de la siguiente forma:
  - `views/`: Vistas principales de la aplicación (Login, Registro, Proyectos, Tareas, Equipos, Mi Cuenta y página 404).
  - `components/`: Componentes reutilizables (formularios, listados, tarjetas, barra de navegación y pie de página).
  - `context/`: `AuthContext` para la gestión global de la sesión del usuario y el token sin propagar props innecesarias.
  - `services/`: Módulos de comunicación con el backend (`api.js` centraliza las peticiones e inyecta la cabecera `Authorization: Bearer <token>`).

---

## Instrucciones de Instalación y Puesta en Marcha

### 1. Configuración del Backend (`backend/`)

1. Abrir una terminal, ingresar a la carpeta del backend e instalar las dependencias:
   ```bash
   cd backend
   npm install
   ```
2. Crear un archivo `.env` en la raíz de `backend/` tomando como base el archivo `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://<USUARIO>:<PASSWORD>@cluster0.nvwrxqy.mongodb.net/gestor_proyectos?retryWrites=true&w=majority
   JWT_SECRET=clave_secreta_jwt
   ```
   *(También es posible utilizar una instancia local de MongoDB: `mongodb://127.0.0.1:27017/gestor_proyectos`)*.
3. Iniciar el servidor:
   ```bash
   npm start
   ```
   *(O bien `npm run dev` para ejecutarlo con nodemon durante el desarrollo).*

### 2. Configuración del Frontend (`frontend/`)

1. En una segunda terminal, ingresar a la carpeta del frontend e instalar las dependencias:
   ```bash
   cd frontend
   npm install
   ```
2. Iniciar el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
3. Acceder desde el navegador a la dirección indicada por Vite (por defecto `http://localhost:5173`).

---

## Endpoints de la API REST

| Recurso | Método | URI | Acceso | Descripción |
| :--- | :---: | :--- | :---: | :--- |
| **Auth** | `POST` | `/api/users/register` | Público | Registro de nuevo usuario (nombre, email, contraseña y rol) |
| **Auth** | `POST` | `/api/users/login` | Público | Autenticación y generación del token JWT |
| **Usuarios** | `GET` | `/api/users` | Protegido (JWT) | Listado de usuarios registrados (excluyendo la contraseña) |
| **Usuarios** | `GET` | `/api/users/:id` | Protegido (JWT) | Detalle de un usuario por su ID |
| **Usuarios** | `PUT` | `/api/users/:id` | Protegido (JWT) | Actualización de perfil o contraseña (cuenta propia) |
| **Usuarios** | `DELETE` | `/api/users/:id` | Protegido (JWT) | Eliminación de la cuenta (cuenta propia) |
| **Equipos** | `GET / POST` | `/api/teams` | Protegido (JWT) | Obtener todos los equipos / Crear un nuevo equipo |
| **Equipos** | `GET / PUT / DELETE` | `/api/teams/:id` | Protegido (JWT) | Detalle, edición y baja de un equipo |
| **Proyectos** | `GET / POST` | `/api/projects` | Protegido (JWT) | Listar proyectos (con filtro opcional `?status=`) / Crear proyecto |
| **Proyectos** | `GET / PUT / DELETE` | `/api/projects/:id` | Protegido (JWT) | Detalle, edición y baja de proyecto (con borrado de tareas asociadas) |
| **Proyectos** | `GET` | `/api/projects/:id/tasks` | Protegido (JWT) | Obtener las tareas asociadas a un proyecto específico |
| **Tareas** | `GET / POST` | `/api/tasks` | Protegido (JWT) | Listar tareas / Crear una nueva tarea asignada a un proyecto |
| **Tareas** | `GET / PUT / DELETE` | `/api/tasks/:id` | Protegido (JWT) | Detalle, actualización de estado/datos y baja de tarea |
