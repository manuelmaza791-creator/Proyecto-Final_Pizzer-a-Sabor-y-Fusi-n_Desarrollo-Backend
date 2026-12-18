const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const {
  registrarUsuario,
  verificarCredenciales,
  obtenerPizzas,
  obtenerPizzaPorId,
  crearPizza,
  registrarCompra,
} = require("./consultas");

const {
  validarCredenciales,
  verificarToken,
} = require("./middlewares/middleware");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- RUTAS DE AUTENTICACIÓN ---
app.post("/api/auth/register", validarCredenciales, async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await registrarUsuario(email, password);
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
    );
    res.status(201).json({ token, email: usuario.email });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }
    res.status(500).json({ error: "Error al registrar usuario" });
  }
});

app.post("/api/auth/login", validarCredenciales, async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await verificarCredenciales(email, password);
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
    );
    res.json({ token, email: usuario.email });
  } catch (error) {
    res
      .status(error.code || 500)
      .json({ error: error.message || "Error en el servidor" });
  }
});

app.get("/api/auth/me", verificarToken, (req, res) => {
  res.json({ id: req.usuario.id, email: req.usuario.email });
});

// --- RUTAS DE PIZZAS ---
app.get("/api/pizzas", async (req, res) => {
  try {
    const pizzas = await obtenerPizzas();
    res.json(pizzas);
  } catch (error) {
    console.error("Error al obtener las pizzas:", error);
    res.status(500).json({ error: "Error al obtener las pizzas" });
  }
});

app.get("/api/pizzas/:id", async (req, res) => {
  try {
    const pizza = await obtenerPizzaPorId(req.params.id);
    res.json(pizza);
  } catch (error) {
    res
      .status(error.code || 500)
      .json({ error: error.message || "Error al obtener la pizza" });
  }
});

app.post("/api/pizzas", verificarToken, async (req, res) => {
  try {
    const nuevaPizza = await crearPizza(req.body, req.usuario.id);
    res.status(201).json(nuevaPizza);
  } catch (error) {
    res.status(500).json({ error: "Error al crear la pizza" });
  }
});

// --- RUTA DE COMPRAS (CHECKOUT) ---
app.post("/api/checkouts", verificarToken, async (req, res) => {
  try {
    const { cart } = req.body;
    if (!cart || cart.length === 0) {
      return res.status(400).json({ error: "El carrito está vacío" });
    }
    const resultado = await registrarCompra(req.usuario.id, cart);
    res
      .status(201)
      .json({ message: "Compra realizada con éxito", ...resultado });
  } catch (error) {
    res.status(500).json({ error: "Error al procesar la compra" });
  }
});

// Exportamos 'app' para que Supertest pueda probarlo en el Paso 6
// if (require.main === module) {}
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () =>
    console.log(`🔥 Servidor encendido en http://localhost:${PORT}`),
  );
}
module.exports = app;
