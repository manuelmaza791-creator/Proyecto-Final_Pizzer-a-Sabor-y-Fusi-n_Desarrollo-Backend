const request = require("supertest");
const app = require("../index");

describe("Pruebas de la API REST - Pizzería Sabor y Fusión", () => {
  // Test 1: Ruta GET /api/pizzas devuelve 200 y un arreglo
  test("GET /api/pizzas debe responder con status 200 y un arreglo de pizzas", async () => {
    const response = await request(app).get("/api/pizzas");
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  // Test 2: Ruta GET /api/pizzas/:id con ID inexistente devuelve 404
  test("GET /api/pizzas/P999 debe responder con status 404 si la pizza no existe", async () => {
    const response = await request(app).get("/api/pizzas/P999");
    expect(response.statusCode).toBe(404);
  });

  // Test 3: Ruta protegida POST /api/pizzas sin token devuelve 401
  test("POST /api/pizzas sin token debe responder con status 401", async () => {
    const response = await request(app).post("/api/pizzas").send({
      name: "pizza test",
      price: 5000,
    });
    expect(response.statusCode).toBe(401);
  });

  // Test 4: Ruta POST /api/auth/login sin credenciales devuelve 400
  test("POST /api/auth/login con campos vacíos debe responder con status 400", async () => {
    const response = await request(app).post("/api/auth/login").send({});
    expect(response.statusCode).toBe(400);
  });
});
