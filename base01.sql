-- Ejecuta todo este script en MariaDB (phpMyAdmin o consola).
-- No borra los datos que ya tengas guardados.

CREATE DATABASE IF NOT EXISTS base01
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE base01;

CREATE TABLE IF NOT EXISTS personal (
  codigo INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad   INT NOT NULL
);

-- Agrega las columnas nuevas (sirve aunque la tabla ya exista)
ALTER TABLE personal
  ADD COLUMN IF NOT EXISTS ciudad VARCHAR(100),
  ADD COLUMN IF NOT EXISTS telefono VARCHAR(15),
  ADD COLUMN IF NOT EXISTS sexo CHAR(1),
  ADD COLUMN IF NOT EXISTS email VARCHAR(100),
  ADD COLUMN IF NOT EXISTS fecha_nacimiento DATE,
  ADD COLUMN IF NOT EXISTS salario DECIMAL(10,2),
  ADD COLUMN IF NOT EXISTS profesion VARCHAR(100);
