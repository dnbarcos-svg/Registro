// CONTROLADOR: recibe la petición, valida, llama al modelo y elige la vista.

const Personal = require("../models/personal.model");

const CAMPOS = ["nombre", "edad", "ciudad", "telefono", "sexo", "email", "fecha_nacimiento", "salario", "profesion"];
const VACIO = Object.fromEntries(CAMPOS.map((c) => [c, ""]));

async function renderizar(res, { status = 200, datos = VACIO, error = null, guardado = false }) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error(err);
    status = 500;
    error = error || "No se pudo conectar con la base de datos. Revisa que MariaDB esté encendido.";
  }
  res.status(status).render("index", { datos, personas, error, guardado });
}

// Devuelve el mensaje del primer error, o null si todo está bien
function validar(d) {
  if (CAMPOS.some((c) => d[c] === "")) return "Completa todos los campos.";
  if ([d.nombre, d.ciudad, d.email, d.profesion].some((t) => t.length > 100)) return "Máximo 100 letras por campo.";
  const edad = Number(d.edad);
  if (!Number.isInteger(edad) || edad < 0 || edad > 120) return "La edad debe ser un número entero entre 0 y 120.";
  if (!/^\d{7,15}$/.test(d.telefono)) return "El teléfono debe tener entre 7 y 15 números.";
  if (d.sexo !== "F" && d.sexo !== "M") return "Selecciona el sexo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return "El email no es válido.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.fecha_nacimiento) || d.fecha_nacimiento < "1900-01-01") return "La fecha de nacimiento no es válida.";
  const salario = Number(d.salario);
  if (!(salario >= 0 && salario <= 99999999)) return "El salario no es válido.";
  return null;
}

// GET /
exports.mostrarFormulario = (req, res) => {
  renderizar(res, { guardado: req.query.guardado === "1" });
};

// POST /guardar
exports.guardar = async (req, res) => {
  const datos = Object.fromEntries(CAMPOS.map((c) => [c, String(req.body[c] || "").trim()]));

  const error = validar(datos);
  if (error) return renderizar(res, { status: 400, datos, error });

  try {
    await Personal.crear(datos);
    res.redirect("/?guardado=1");
  } catch (err) {
    console.error(err);
    renderizar(res, { status: 500, datos, error: "No se pudo guardar en la base de datos. Inténtalo de nuevo." });
  }
};
