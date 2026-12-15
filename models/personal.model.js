// MODELO: el único archivo que habla con la base de datos.

const db = require("../config/db");

const Personal = {
  async crear(p) {
    const sql = `INSERT INTO personal
      (nombre, edad, ciudad, telefono, sexo, email, fecha_nacimiento, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const [resultado] = await db.execute(sql, [
      p.nombre, p.edad, p.ciudad, p.telefono, p.sexo,
      p.email, p.fecha_nacimiento, p.salario, p.profesion
    ]);
    return resultado.insertId;
  },

  async listar() {
    const sql = `SELECT codigo, nombre, edad, ciudad, telefono, sexo, email,
      DATE_FORMAT(fecha_nacimiento, '%Y-%m-%d') AS fecha_nacimiento, salario, profesion
      FROM personal ORDER BY codigo DESC`;
    const [filas] = await db.execute(sql);
    return filas;
  }
};

module.exports = Personal;
