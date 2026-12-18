const jwt = require("jsonwebtoken");
require("dotenv").config();

// Middleware 1: Validar que no vengan campos vacíos en Login/Register
const validarCredenciales = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }
  next();
};

// Middleware 2: Verificar el Token JWT en las cabeceras (Authorization: Bearer <token>)
const verificarToken = (req, res, next) => {
  try {
    const authorization = req.header("Authorization");
    if (!authorization) {
      return res
        .status(401)
        .json({ error: "No se proporcionó un token de acceso" });
    }

    const token = authorization.split("Bearer ")[1];
    if (!token) {
      return res.status(401).json({ error: "Formato de token inválido" });
    }

    // Validamos la firma del token y extraemos los datos del usuario (id, email)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
};

module.exports = { validarCredenciales, verificarToken };
