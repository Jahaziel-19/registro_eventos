const MAX_TAMANO_ARCHIVO_BYTES = 2 * 1024 * 1024;
const EXTENSIONES_PERMITIDAS = [".pdf", ".jpg", ".jpeg", ".png"];
const MIME_PERMITIDOS = ["application/pdf", "image/jpeg", "image/png"];

/**
 * Valida el nombre completo (obligatorio, letras/espacios, nombre y apellido).
 * @param {string} valor
 * @returns {string} Mensaje de error o cadena vacía si es válido.
 */
function validarNombre(valor) {
  const texto = typeof valor === "string" ? valor.trim() : "";
  if (!texto) {
    return "Ingresa tu nombre completo.";
  }
  if (texto.length < 3) {
    return "El nombre debe tener al menos 3 caracteres.";
  }
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s'-]+$/.test(texto)) {
    return "El nombre solo debe contener letras y espacios.";
  }
  const palabras = texto.split(/\s+/).filter(Boolean);
  if (palabras.length < 2) {
    return "Por favor ingresa al menos nombre y apellido.";
  }
  return "";
}

/**
 * Valida el formato del correo electrónico.
 * @param {string} valor
 * @returns {string}
 */
function validarCorreo(valor) {
  const texto = typeof valor === "string" ? valor.trim() : "";
  if (!texto) {
    return "Ingresa tu correo electrónico.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(texto)) {
    return "Ingresa un correo electrónico válido (ej. nombre@dominio.com).";
  }
  return "";
}

/**
 * Valida que el teléfono tenga exactamente 10 dígitos numéricos.
 * @param {string} valor
 * @returns {string}
 */
function validarTelefono(valor) {
  const texto = typeof valor === "string" ? valor.trim() : "";
  if (!texto) {
    return "Ingresa tu número de teléfono.";
  }
  const soloDigitos = texto.replace(/[\s()-]/g, "");
  if (!/^\d{10}$/.test(soloDigitos)) {
    return "El teléfono debe contener exactamente 10 dígitos numéricos.";
  }
  return "";
}

/**
 * Valida que se haya elegido al menos un interés.
 * @param {Array<string>} intereses
 * @returns {string}
 */
function validarIntereses(intereses) {
  if (!Array.isArray(intereses) || intereses.length === 0) {
    return "Selecciona al menos un tema de interés.";
  }
  return "";
}

/**
 * Valida que se haya elegido un horario preferido.
 * @param {string} horario
 * @returns {string}
 */
function validarHorario(horario) {
  const texto = typeof horario === "string" ? horario.trim() : "";
  if (!texto) {
    return "Selecciona un horario preferido para asistir.";
  }
  return "";
}

/**
 * Valida que la fecha no esté en el pasado ni exceda 12 meses a futuro.
 * @param {string} valorFecha Formato YYYY-MM-DD.
 * @param {Date} [fechaReferencia] Fecha actual inyectable para pruebas.
 * @returns {string}
 */
function validarFecha(valorFecha, fechaReferencia = new Date()) {
  const texto = typeof valorFecha === "string" ? valorFecha.trim() : "";
  if (!texto) {
    return "Selecciona la fecha del evento.";
  }

  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto);
  if (!coincidencia) {
    return "La fecha ingresada no tiene un formato válido.";
  }

  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]) - 1;
  const dia = Number(coincidencia[3]);
  const fechaSeleccionada = new Date(anio, mes, dia);

  if (
    fechaSeleccionada.getFullYear() !== anio ||
    fechaSeleccionada.getMonth() !== mes ||
    fechaSeleccionada.getDate() !== dia
  ) {
    return "La fecha ingresada no es válida.";
  }

  const hoy = new Date(
    fechaReferencia.getFullYear(),
    fechaReferencia.getMonth(),
    fechaReferencia.getDate()
  );

  if (fechaSeleccionada < hoy) {
    return "La fecha del evento no puede ser anterior a hoy.";
  }

  const limiteAnual = new Date(hoy);
  limiteAnual.setFullYear(limiteAnual.getFullYear() + 1);
  if (fechaSeleccionada > limiteAnual) {
    return "Solo puedes registrar fechas dentro de los próximos 12 meses.";
  }

  return "";
}

/**
 * Valida el archivo opcional de identificación (tipo y tamaño <= 2 MB).
 * @param {{ name: string, size: number, type?: string } | null | undefined} archivo
 * @returns {string}
 */
function validarArchivo(archivo) {
  if (!archivo) {
    return "";
  }

  const nombre = typeof archivo.name === "string" ? archivo.name.toLowerCase() : "";
  const extensionValida = EXTENSIONES_PERMITIDAS.some((ext) => nombre.endsWith(ext));
  const mimeValido = !archivo.type || MIME_PERMITIDOS.includes(archivo.type);

  if (!extensionValida || !mimeValido) {
    return "El archivo debe ser PDF, JPG o PNG.";
  }

  if (typeof archivo.size === "number" && archivo.size > MAX_TAMANO_ARCHIVO_BYTES) {
    return "El archivo supera el tamaño máximo permitido de 2 MB.";
  }

  return "";
}

/**
 * Ejecuta todas las validaciones del formulario y devuelve un mapa de errores.
 * @param {object} datos
 * @param {Date} [fechaReferencia]
 * @returns {{ valido: boolean, errores: Record<string, string> }}
 */
function validarFormularioCompleto(datos, fechaReferencia = new Date()) {
  const errores = {
    nombre: validarNombre(datos.nombre),
    correo: validarCorreo(datos.correo),
    telefono: validarTelefono(datos.telefono),
    intereses: validarIntereses(datos.intereses),
    horario: validarHorario(datos.horario),
    fecha: validarFecha(datos.fecha, fechaReferencia),
    archivo: validarArchivo(datos.archivo),
  };

  const valido = Object.values(errores).every((mensaje) => mensaje === "");
  return { valido, errores };
}

/**
 * Inicializa el formulario y sus manejadores de eventos en el navegador.
 */
function inicializarFormulario() {
  const form = document.getElementById("registro-form");
  const resultado = document.getElementById("resultado");
  const resetBtn = document.getElementById("reset-btn");

  if (!form || !resultado || !resetBtn) {
    return;
  }

  const inputNombre = document.getElementById("nombre");
  const inputCorreo = document.getElementById("correo");
  const inputTelefono = document.getElementById("telefono");
  const inputFecha = document.getElementById("fecha");
  const inputArchivo = document.getElementById("archivo");

  const hoyIso = new Date().toISOString().split("T")[0];
  inputFecha.min = hoyIso;

  function obtenerInteresesSeleccionados() {
    return Array.from(form.querySelectorAll('input[name="intereses"]:checked')).map(
      (checkbox) => checkbox.value
    );
  }

  function obtenerHorarioSeleccionado() {
    const seleccionado = form.querySelector('input[name="horario"]:checked');
    return seleccionado ? seleccionado.value : "";
  }

  function obtenerDatosFormulario() {
    return {
      nombre: inputNombre.value,
      correo: inputCorreo.value,
      telefono: inputTelefono.value,
      intereses: obtenerInteresesSeleccionados(),
      horario: obtenerHorarioSeleccionado(),
      fecha: inputFecha.value,
      archivo: inputArchivo.files && inputArchivo.files[0] ? inputArchivo.files[0] : null,
    };
  }

  function mostrarErrorCampo(campo, mensaje, elementoInput) {
    const contenedorError = document.getElementById(`error-${campo}`);
    if (contenedorError) {
      contenedorError.textContent = mensaje;
    }
    if (elementoInput) {
      elementoInput.classList.toggle("is-invalid", Boolean(mensaje));
      elementoInput.setAttribute("aria-invalid", mensaje ? "true" : "false");
    }
  }

  function aplicarErrores(errores) {
    mostrarErrorCampo("nombre", errores.nombre, inputNombre);
    mostrarErrorCampo("correo", errores.correo, inputCorreo);
    mostrarErrorCampo("telefono", errores.telefono, inputTelefono);
    mostrarErrorCampo("intereses", errores.intereses);
    mostrarErrorCampo("horario", errores.horario);
    mostrarErrorCampo("fecha", errores.fecha, inputFecha);
    mostrarErrorCampo("archivo", errores.archivo, inputArchivo);
  }

  function renderizarConfirmacion(datos) {
    resultado.replaceChildren();

    const titulo = document.createElement("h2");
    titulo.textContent = "¡Registro completado con éxito!";

    const lista = document.createElement("ul");
    const filas = [
      `Nombre: ${datos.nombre.trim()}`,
      `Correo: ${datos.correo.trim()}`,
      `Teléfono: ${datos.telefono.trim()}`,
      `Intereses: ${datos.intereses.join(", ")}`,
      `Horario preferido: ${datos.horario}`,
      `Fecha del evento: ${datos.fecha}`,
      `Identificación: ${datos.archivo ? `${datos.archivo.name} (${Math.round(datos.archivo.size / 1024)} KB)` : "No adjuntada"}`,
    ];

    for (const texto of filas) {
      const li = document.createElement("li");
      li.textContent = texto;
      lista.appendChild(li);
    }

    resultado.appendChild(titulo);
    resultado.appendChild(lista);
    resultado.classList.remove("hidden");
  }

  inputNombre.addEventListener("blur", () =>
    mostrarErrorCampo("nombre", validarNombre(inputNombre.value), inputNombre)
  );
  inputCorreo.addEventListener("blur", () =>
    mostrarErrorCampo("correo", validarCorreo(inputCorreo.value), inputCorreo)
  );
  inputTelefono.addEventListener("blur", () =>
    mostrarErrorCampo("telefono", validarTelefono(inputTelefono.value), inputTelefono)
  );
  inputFecha.addEventListener("change", () =>
    mostrarErrorCampo("fecha", validarFecha(inputFecha.value), inputFecha)
  );
  inputArchivo.addEventListener("change", () => {
    const archivo = inputArchivo.files && inputArchivo.files[0] ? inputArchivo.files[0] : null;
    mostrarErrorCampo("archivo", validarArchivo(archivo), inputArchivo);
  });

  form.addEventListener("change", (event) => {
    if (event.target.name === "intereses") {
      mostrarErrorCampo("intereses", validarIntereses(obtenerInteresesSeleccionados()));
    }
    if (event.target.name === "horario") {
      mostrarErrorCampo("horario", validarHorario(obtenerHorarioSeleccionado()));
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const datos = obtenerDatosFormulario();
    const { valido, errores } = validarFormularioCompleto(datos);

    aplicarErrores(errores);

    if (!valido) {
      resultado.classList.add("hidden");
      return;
    }

    renderizarConfirmacion(datos);
  });

  resetBtn.addEventListener("click", () => {
    aplicarErrores({
      nombre: "",
      correo: "",
      telefono: "",
      intereses: "",
      horario: "",
      fecha: "",
      archivo: "",
    });
    resultado.classList.add("hidden");
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", inicializarFormulario);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MAX_TAMANO_ARCHIVO_BYTES,
    validarNombre,
    validarCorreo,
    validarTelefono,
    validarIntereses,
    validarHorario,
    validarFecha,
    validarArchivo,
    validarFormularioCompleto,
    inicializarFormulario,
  };
}
