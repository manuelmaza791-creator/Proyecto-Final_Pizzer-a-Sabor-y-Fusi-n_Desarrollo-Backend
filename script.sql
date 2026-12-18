-- Active: 1784790041407@@127.0.0.1@5432@pizzeria_sabor_fusion
CREATE DATABASE pizzeria_sabor_fusion;

\c pizzeria_sabor_fusion;

-- 1. Tabla de Usuarios
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Tabla de Pizzas (Productos)
CREATE TABLE pizzas (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  description TEXT NOT NULL,
  img VARCHAR(255) NOT NULL,
  ingredients TEXT[] NOT NULL,
  user_id INT REFERENCES users(id) ON DELETE SET NULL
);

-- 3. Tabla de Pedidos (Órdenes)
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  total NUMERIC(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Tabla Detalle de Pedidos
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id) ON DELETE CASCADE,
  pizza_id VARCHAR(20) REFERENCES pizzas(id),
  quantity INT NOT NULL,
  price NUMERIC(10, 2) NOT NULL
);

-- Insertamos las 6 pizzas actualizadas de Pizzería Sabor y Fusión
INSERT INTO pizzas (id, name, price, description, img, ingredients) VALUES
('P001', 'Napolitana', 69.0, 'La pizza napolitana es la pizza tradicional, famosa por tener una masa muy fina y suave en el centro, con bordes altos y esponjosos. Con ingredientes frescos y de buena calidad, lleva salsa de tomate triturado, queso mozzarella fresco, hojas de albahaca y un chorrito de aceite de oliva.', '/img/p001.jpg', ARRAY['mozzarella', 'tomates', 'jamón', 'orégano']),
('P002', 'Española', 59.0, 'Es una especialidad de sabor intenso y ligeramente ahumado que combina una base de masa de pizza y queso derretido con embutidos curados (chorizo), aceitunas y vegetales con una base de mantequilla con ajo o salsa de tomate.', '/img/p002.jpg', ARRAY['mozzarella', 'pimiento rojo', 'champiñones', 'aceitunas negras y verdes']),
('P003', 'Pepperoni', 55.0, 'La pizza de pepperoni es una de las pizzas más populares, preparada con una base de masa de trigo, salsa de tomate, queso mozzarella derretido y abundantes rodajas de pepperoni, que le dan un color rojo intenso y un sabor ligeramente picante y ahumado.', '/img/p003.jpg', ARRAY['salsa de tomate', 'mozzarella', 'pepperoni', 'orégano']),
('P004', 'Cuatro Estaciones', 69.0, 'Cuatro combinaciones clásicas en una sola pizza sobre nuestra masa de harina de trigo con salsa de tomate y queso mozzarella: pepperoni, jamón, pollo deshilachado y un mix fresco con vegetales salteados de aros de cebolla con pimientos rojo y verde.', '/img/p004.jpg', ARRAY['Queso mozzarella', 'pollo deshilachado', 'vegetales salteados', 'pepperoni', 'jamón']),
('P005', 'Pizza Gourmet', 49.0, 'El equilibrio perfecto entre lo salado y lo dulce: Masa a base de harina de trigo horneada con salsa de tomate de la casa, queso mozzarella derretido, trozos suaves de queso crema, tiras de tocino crocante y un toque dulce de cebolla caramelizada.', '/img/p005.jpg', ARRAY['queso mozzarella', 'salsa de tomate', 'queso crema', 'tocino ahumado', 'cebolla caramelizada']),
('P006', 'Pizza Suprema de Pollo', 59.0, 'La favorita para compartir en familia: Generosa porción de queso mozzarella fundido sobre salsa de tomate de la casa, acompañada de trozos de pechuga de pollo sazonado, lonjas de jamón, cebolla blanca y tiras frescas de pimientos rojo y verde.', '/img/p006.jpg', ARRAY['queso mozzarella', 'pimientos rojo y verde', 'salsa de tomate', 'pechuga de pollo', 'jamón ingles']);
