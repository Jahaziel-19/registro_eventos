# Formulario de Registro de Eventos (`registro_eventos`)

Aplicación web de registro de asistentes con HTML, CSS y JavaScript separados en archivos independientes y validaciones personalizadas por campo.

## Características y validaciones

1. **Nombre completo**: obligatorio, mínimo 3 caracteres, solo letras/espacios y al menos nombre y apellido.
2. **Correo electrónico**: obligatorio y con formato válido (`usuario@dominio.ext`).
3. **Teléfono**: obligatorio y validado a exactamente 10 dígitos numéricos.
4. **Intereses (casillas de verificación)**: requiere seleccionar al menos una opción.
5. **Horario preferido (botones de radio)**: requiere seleccionar Mañana, Tarde o Noche.
6. **Fecha del evento**: obligatoria, no anterior a hoy y dentro de los próximos 12 meses.
7. **Identificación opcional**: si se adjunta archivo, valida formato (`.pdf`, `.jpg`, `.jpeg`, `.png`) y tamaño máximo de 2 MB.

## Estructura

- `index.html`: Formulario semántico y resumen de confirmación.
- `styles.css`: Estilos responsivos y estados visuales de error/éxito.
- `app.js`: Reglas de validación y manejo de eventos del formulario.
- `app.test.js`: Pruebas unitarias de todas las validaciones con `node:test`.

## Uso y pruebas

Abre `index.html` en el navegador para usar el formulario, o ejecuta las pruebas unitarias:

```bash
npm test
```
