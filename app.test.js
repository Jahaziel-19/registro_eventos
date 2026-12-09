const test = require("node:test");
const assert = require("node:assert/strict");
const {
  MAX_TAMANO_ARCHIVO_BYTES,
  validarNombre,
  validarCorreo,
  validarTelefono,
  validarIntereses,
  validarHorario,
  validarFecha,
  validarArchivo,
  validarFormularioCompleto,
} = require("./app");

test("validarNombre exige nombre y apellido sin caracteres inválidos", () => {
  assert.equal(validarNombre("Ana López"), "");
  assert.match(validarNombre(""), /ingresa tu nombre/i);
  assert.match(validarNombre("Al"), /al menos 3 caracteres/i);
  assert.match(validarNombre("Ana123 López"), /solo debe contener letras/i);
  assert.match(validarNombre("Ana"), /nombre y apellido/i);
});

test("validarCorreo y validarTelefono validan formatos esperados", () => {
  assert.equal(validarCorreo("ana@ejemplo.com"), "");
  assert.match(validarCorreo("correo-invalido"), /correo electrónico válido/i);

  assert.equal(validarTelefono("55 1234 5678"), "");
  assert.equal(validarTelefono("(55) 1234-5678"), "");
  assert.match(validarTelefono("12345"), /exactamente 10 dígitos/i);
});

test("validarIntereses y validarHorario requieren selección", () => {
  assert.equal(validarIntereses(["Tecnología"]), "");
  assert.match(validarIntereses([]), /al menos un tema/i);

  assert.equal(validarHorario("Tarde"), "");
  assert.match(validarHorario(""), /selecciona un horario/i);
});

test("validarFecha rechaza fechas pasadas y fechas a más de un año", () => {
  const hoy = new Date(2026, 11, 8); // 2026-12-08
  assert.equal(validarFecha("2026-12-15", hoy), "");
  assert.match(validarFecha("2026-12-01", hoy), /no puede ser anterior a hoy/i);
  assert.match(validarFecha("2028-01-01", hoy), /próximos 12 meses/i);
  assert.match(validarFecha("", hoy), /selecciona la fecha/i);
});

test("validarArchivo permite ausencia opcional y valida extensión y peso", () => {
  assert.equal(validarArchivo(null), "");
  assert.equal(
    validarArchivo({ name: "identificacion.pdf", size: 500_000, type: "application/pdf" }),
    ""
  );
  assert.match(
    validarArchivo({ name: "script.exe", size: 1000, type: "application/octet-stream" }),
    /PDF, JPG o PNG/i
  );
  assert.match(
    validarArchivo({
      name: "foto.png",
      size: MAX_TAMANO_ARCHIVO_BYTES + 1,
      type: "image/png",
    }),
    /máximo permitido de 2 MB/i
  );
});

test("validarFormularioCompleto aprueba datos válidos y reporta errores individuales", () => {
  const hoy = new Date(2026, 11, 8);
  const valido = validarFormularioCompleto(
    {
      nombre: "Carlos Méndez",
      correo: "carlos@empresa.com",
      telefono: "5512345678",
      intereses: ["Tecnología", "Diseño"],
      horario: "Mañana",
      fecha: "2026-12-20",
      archivo: { name: "ine.jpg", size: 250_000, type: "image/jpeg" },
    },
    hoy
  );
  assert.equal(valido.valido, true);

  const invalido = validarFormularioCompleto(
    {
      nombre: "Carlos",
      correo: "mal",
      telefono: "123",
      intereses: [],
      horario: "",
      fecha: "2020-01-01",
      archivo: { name: "archivo.txt", size: 100, type: "text/plain" },
    },
    hoy
  );
  assert.equal(invalido.valido, false);
  assert.ok(invalido.errores.nombre);
  assert.ok(invalido.errores.correo);
  assert.ok(invalido.errores.telefono);
  assert.ok(invalido.errores.intereses);
  assert.ok(invalido.errores.horario);
  assert.ok(invalido.errores.fecha);
  assert.ok(invalido.errores.archivo);
});
