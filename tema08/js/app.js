/*
  Tarea 8 · DWEC · Oliver Montes Marcos
  Formulario de inscripción: validación con JavaScript, eventos de los campos y resumen con FormData.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  // En los radio el error es de todo el grupo: se quita a todos los del mismo name
  if (campo.type === "radio") {
    form.querySelectorAll(`[name="${campo.name}"]`).forEach((radio) => radio.classList.remove("is-invalid"));
  } else {
    campo.classList.remove("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  if (aviso !== null) {
    aviso.textContent = "";
    aviso.classList.remove("d-block");
  }
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Vuelve a escribir tu correo.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Elige un taller de la tarde.",
  condiciones: "Tienes que aceptar las condiciones."
};

function mensajeDe(campo) {
  const v = campo.validity;
  if (v.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (v.customError) {
    return campo.validationMessage;                          // el de setCustomValidity
  }
  if (v.typeMismatch) {
    return "Escribe un correo válido, por ejemplo nombre@dominio.es.";
  }
  if (v.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (v.patternMismatch || v.rangeUnderflow || v.rangeOverflow) {
    return campo.title;
  }
  return "Revisa este campo.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Con una flecha, this es window: el formulario es e.target
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Submit: empieza la validación");
  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primero = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.log(`Error en ${campo.id}: ${mensajeDe(campo)}`);
      if (primero === null) {
        primero = campo;
      }
    }
  });

  if (primero !== null) {
    console.log("Hay errores. Foco en:", primero.id);
    primero.focus();
    return;
  }

  console.log("Todo correcto: se envía el formulario");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

// Contador de la textarea
comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
  console.log("Comentarios:", comentarios.value.length, "caracteres");
});

// Valor del range en su <output>
nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log("Nivel:", nivel.value);
});

// Error propio si los dos correos no coinciden
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("Los correos no coinciden");
  } else {
    email2.setCustomValidity("");
  }
}

// En los dos correos: al corregir el primero también se actualiza el segundo
email.addEventListener("input", () => {
  comprobarCorreos();
  if (email2.classList.contains("is-invalid") && email2.checkValidity()) {
    quitarError(email2);
  }
});
email2.addEventListener("input", comprobarCorreos);

// El error desaparece en cuanto el campo se corrige
form.querySelectorAll("input, select, textarea").forEach((campo) => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

// Reset: quita los errores y vuelve a poner el contador y el nivel
form.addEventListener("reset", (e) => {
  console.log("Reset del formulario");
  email2.setCustomValidity("");
  e.target.querySelectorAll("input, select, textarea").forEach((campo) => quitarError(campo));
  contador.textContent = "0";
  valorNivel.textContent = "5";
  document.querySelector("#resumen").replaceChildren();
  document.querySelector("#avisoResumen").textContent = "";
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const verResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const resumen = document.querySelector("#resumen");

verResumen.addEventListener("click", () => {
  const datos = new FormData(form);
  resumen.replaceChildren();
  let total = 0;

  for (const [campo, valor] of datos) {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${campo}: ${valor === "" ? "(vacío)" : valor}`;
    resumen.append(li);
    total++;
  }

  avisoResumen.textContent = `Hay ${total} datos. «Repite el correo» no aparece porque no tiene name, y FormData solo recoge los campos con name (los radio y la casilla, solo si están marcados).`;
  console.log("Resumen con", total, "datos");
});
