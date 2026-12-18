const { Pool } = require("pg");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  allowExitOnIdle: true,
});

// 1. Registrar usuario encriptando su contraseña
const registrarUsuario = async (email, password) => {
  const passwordEncriptada = bcrypt.hashSync(password, 10);
  const query =
    "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email";
  const { rows } = await pool.query(query, [email, passwordEncriptada]);
  return rows[0];
};

// 2. Verificar credenciales para Login
const verificarCredenciales = async (email, password) => {
  const query = "SELECT * FROM users WHERE email = $1";
  const { rows } = await pool.query(query, [email]);
  const usuario = rows[0];

  if (!usuario) throw { code: 401, message: "Email o contraseña incorrectos" };

  const passwordEsCorrecta = bcrypt.compareSync(password, usuario.password);
  if (!passwordEsCorrecta)
    throw { code: 401, message: "Email o contraseña incorrectos" };

  return usuario;
};

// 3. Obtener todas las pizzas (Mapeamos 'description' a 'desc' para respetar tu contrato)
const obtenerPizzas = async () => {
  const query =
    "SELECT id, name, price, description AS desc, img, ingredients FROM pizzas ORDER BY id ASC";
  const { rows } = await pool.query(query);
  return rows;
};

// 4. Obtener una pizza por ID
const obtenerPizzaPorId = async (id) => {
  const query =
    "SELECT id, name, price, description AS desc, img, ingredients FROM pizzas WHERE id = $1";
  const { rows } = await pool.query(query, [id]);
  if (rows.length === 0) throw { code: 404, message: "Pizza no encontrada" };
  return rows[0];
};

// 5. Crear nueva pizza
const crearPizza = async ({ name, price, desc, img, ingredients }, userId) => {
  const nuevoId = "P" + Math.floor(100 + Math.random() * 900);
  const query = `
    INSERT INTO pizzas (id, name, price, description, img, ingredients, user_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING id, name, price, description AS desc, img, ingredients
  `;
  const { rows } = await pool.query(query, [
    nuevoId,
    name,
    price,
    desc,
    img,
    ingredients,
    userId,
  ]);
  return rows[0];
};

// 6. Registrar compra (Checkout)
const registrarCompra = async (userId, cart) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);
  const orderQuery =
    "INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING id";
  const { rows } = await pool.query(orderQuery, [userId, total]);
  const orderId = rows[0].id;

  for (const item of cart) {
    const itemQuery =
      "INSERT INTO order_items (order_id, pizza_id, quantity, price) VALUES ($1, $2, $3, $4)";
    await pool.query(itemQuery, [orderId, item.id, item.count, item.price]);
  }

  return { order_id: orderId, total };
};

module.exports = {
  registrarUsuario,
  verificarCredenciales,
  obtenerPizzas,
  obtenerPizzaPorId,
  crearPizza,
  registrarCompra,
};
