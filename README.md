🍕 Pizzería Sabor y Fusión - Proyecto Final (Backend API REST)

API REST ful desarrollada con Node.js, Express y PostgreSQL como parte del Hito 3 del Proyecto Final de Desarrollo Web Full Stack (Desafío Latam). Gestiona la autenticación y autorización de usuarios mediante JWT, el catálogo de pizzas, la publicación de nuevos productos y el registro de pedidos en base de datos relacional.

🛠️ Tecnologías y Dependencias

• Entorno y Servidor: Node.js, Express
• Base de Datos: PostgreSQL (pg con consultas parametrizadas)
• Seguridad y Autenticación: JSON Web Tokens (jsonwebtoken), encriptación de contraseñas (bcryptjs), variables de entorno (dotenv) y permisos de origen cruzado (cors)
• Testing y Desarrollo: Jest, Supertest, Nodemon

📁 Estructura del Proyecto

Mostrar el código
Descargar diagrama en formato SVG

🗄️ Configuración de la Base de Datos

1. Asegúrate de tener PostgreSQL instalado y en ejecución.
2. Ejecuta el archivo script.sql en psql o pgAdmin 4 para crear la base de datos pizzeria_sabor_fusion, las 4 tablas relacionales (users, pizzas, orders, order_items) e insertar el menú inicial de 6 pizzas.

⚙️ Instalación y Ejecución Local

1. Clona este repositorio en tu equipo:bash
   git clone <URL_DE_TU_REPOSITORIO_BACKEND>

2. Entra a la carpeta del proyecto e instala las dependencias:bash
   npm install

3. Crea un archivo .env en la raíz del proyecto con las siguientes variables:env
   PORT=5000
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña_de_postgres
   DB_HOST=localhost
   DB_PORT=5432
   DB_DATABASE=pizzeria_sabor_fusion
   JWT_SECRET=tu_clave_secreta_jwt

4. Inicia el servidor en modo desarrollo:bash
   npm run dev
   El servidor quedará escuchando en http://localhost:5000.

🛣️ Endpoints Principales de la API

Método Ruta Acceso Descripción
POST
/api/auth/register Público Registra un nuevo usuario y devuelve un Token JWT.
POST
/api/auth/login Público Autentica credenciales y devuelve un Token JWT.
GET
/api/auth/me Privado (JWT) Devuelve los datos del usuario autenticado.
GET
/api/pizzas Público Obtiene el listado completo de pizzas disponibles.
GET
/api/pizzas/:id Público Obtiene el detalle de una pizza específica por su ID.
POST
/api/pizzas Privado (JWT) Crea y guarda una nueva pizza en la base de datos.
POST
/api/checkouts Privado (JWT) Registra una orden de compra y su detalle en PostgreSQL.

🧪 Ejecución de Pruebas (Testing)

Para ejecutar la suite de pruebas automatizadas con Jest y Supertest (validando códigos de estado 200, 400, 401 y 404):
bash
npm test
