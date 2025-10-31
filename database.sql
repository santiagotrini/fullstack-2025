DROP DATABASE IF EXISTS fullstack_2025;
CREATE DATABASE IF NOT EXISTS fullstack_2025;
USE fullstack_2025;
CREATE TABLE tasks(
  id INT AUTO_INCREMENT PRIMARY KEY,
  description TEXT NOT NULL,
  done BOOLEAN DEFAULT FALSE
);

INSERT INTO tasks(description) VALUES
('Comprar pan'),
('Estudiar funciones recursivas'),
('Lavar la ropa'),
('Pasear al perro');