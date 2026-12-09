/*
  Tarea 9 · DWEC · Oliver Montes Marcos
  Laboratorio de eventos.

  Seis ejercicios: formas de enganchar un evento, teclado, captura y burbujeo,
  delegación, expresiones regulares y cookies.
  · Eventos con addEventListener (el atributo y la propiedad onclick, solo en el ejercicio 1).
  · Flechas en los callbacks, con e.target o e.currentTarget en vez de this.
  · Los resultados se pintan en la página y dejan rastro en la consola.
  · El ejercicio 6 (cookies) hay que abrirlo con Live Server, no con doble clic.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

// Forma 2: la propiedad onclick. Solo guarda UNA función: la segunda asignación machaca a la primera
const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad .onclick", "segundo manejador (el primero ya no está)");

// Forma 3: addEventListener. Cada llamada AÑADE un manejador, así que se ejecutan los dos, en orden
const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

// { once: true }: el manejador se quita solo después del primer clic
document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  // e.target puede ser el <i> del icono; e.currentTarget siempre es el botón que escucha
  console.log("Ejercicio 1 · target:", e.target, "currentTarget:", e.currentTarget);
  anotar1("once", "solo responde al primer clic");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

// El enlace «Limpiar el registro»
document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1 · registro limpio");
});


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

// e.key: el carácter que sale ("a" o "A"); e.code: la tecla física ("KeyA" en los dos casos)
teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log(`Ejercicio 2 · key: ${e.key} · code: ${e.code}`);
});

// Solo cifras: se cancelan los caracteres (nombre de una letra) que no son cifras.
// Las teclas especiales tienen nombres largos ("Backspace", "Tab", "ArrowLeft") y los atajos llevan Ctrl
const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");
soloCifras.addEventListener("keydown", (e) => {
  const esCaracter = e.key.length === 1;
  const esCifra = /^[0-9]$/.test(e.key);
  if (esCaracter && !esCifra && !e.ctrlKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · bloqueada la tecla ${e.key}`);
  } else {
    aviso2.textContent = "";
  }
});

// Atajo para toda la página: Esc limpia los registros y la casilla de las teclas
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Ejercicio 2 · Esc: registros limpios");
  }
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

// Dos manejadores en cada caja: el evento baja en la captura (exterior → interior)
// y sube en el burbujeo (interior → exterior)
document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  // Fase de captura: true como tercer parámetro
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  // Fase de burbujeo: sin tercer parámetro
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("Ejercicio 3 · propagación parada en medio");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

// Crea un <li> igual que los del HTML. Sin addEventListener: de los clics se encarga la lista
function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.classList.add("btn-close");
  cerrar.setAttribute("aria-label", "Borrar");

  li.append(span, cerrar);
  ideas.append(li);
  console.log(`Ejercicio 4 · nueva idea: ${texto}`);
}

// Submit del formulario: no se envía; si la idea está vacía, se marca el campo
document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · idea vacía");
    return;
  }
  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
});

// Al escribir, se quita la marca de error
idea.addEventListener("input", () => idea.classList.remove("is-invalid"));

// Delegación: UN solo manejador en la lista. El clic en cualquier <li> sube (burbujeo) hasta #ideas,
// así que sirve para las ideas del HTML y para las que se crean después
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li === null) {
    return;
  }
  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log("Ejercicio 4 · idea borrada");
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log("Ejercicio 4 · idea tachada o destachada");
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                    // ocho cifras y una letra
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,                 // provincia 01-52 y tres cifras más
  telefono: /^[6789][0-9]{8}$/,                               // empieza por 6, 7, 8 o 9 y ocho cifras más
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,         // sin vocales, Ñ ni Q; espacio opcional
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i          // algo@algo.dos-o-más-letras
};

// Delegación: un solo manejador de input en el formulario; el input de cada campo sube hasta él
document.querySelector("#comprobador").addEventListener("input", (e) => {
  const campo = e.target;
  const regla = REGLAS[campo.id];
  document.querySelector("#patron").textContent = String(regla);

  const valor = campo.value.trim();
  if (valor === "") {
    campo.classList.remove("is-valid", "is-invalid");
    return;
  }
  const correcto = regla.test(valor);
  campo.classList.toggle("is-valid", correcto);
  campo.classList.toggle("is-invalid", !correcto);
  console.log(`Ejercicio 5 · ${campo.id}: «${valor}» ${correcto ? "correcto" : "incorrecto"}`);
});

// Ocultar teléfonos: con la g, match() devuelve TODAS las coincidencias y replace() las cambia todas.
// Sin la g, match() devuelve solo la primera (con su posición) y replace() solo cambia la primera
document.querySelector("#ocultar").addEventListener("click", () => {
  const expTelefono = /[6789][0-9]{8}/g;
  const texto = document.querySelector("#texto5").value;

  const encontrados = texto.match(expTelefono);              // null si no hay ninguno
  const total = encontrados === null ? 0 : encontrados.length;

  document.querySelector("#resultado5").textContent = texto.replace(expTelefono, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Ejercicio 5 · teléfonos encontrados:", encontrados);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Devuelve el valor de una cookie, decodificado, o null si no está.
// document.cookie es un texto como "tema=oscuro; nombre=Luc%C3%ADa"
function leerCookie(nombre) {
  const prefijo = `${nombre}=`;
  const trozo = document.cookie.split("; ").find((c) => c.startsWith(prefijo));
  if (trozo === undefined) {
    return null;
  }
  // Todo lo que va detrás del primer "=", aunque el valor tenga más "="
  return decodeURIComponent(trozo.substring(prefijo.length));
}

// Para borrarla se escribe vacía con max-age=0 y el MISMO path con que se guardó
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
  console.log(`Ejercicio 6 · cookie borrada: ${nombre}`);
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Lee las cookies y lo aplica todo: tema, formulario, saludo y contenido de document.cookie
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") === "oscuro" ? "oscuro" : "claro";

  aplicarTema(tema);
  document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;
  nombre6.value = nombre === null ? "" : nombre;

  const saludo = document.querySelector("#saludo");
  if (nombre === null) {
    saludo.textContent = "No hay preferencias guardadas.";
  } else {
    saludo.textContent = `Hola, ${nombre}. Tu tema es el ${tema}.`;
  }

  document.querySelector("#verCookies").textContent = document.cookie === "" ? "(vacío)" : document.cookie;
  console.log(`Ejercicio 6 · cookies: ${document.cookie}`);
}

// Guardar: si no hay nombre, se marca el campo y no se guarda nada
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 · nombre vacío, no se guarda");
    return;
  }
  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  console.log(`Ejercicio 6 · guardado: ${nombre}, ${tema}`);
  mostrarPreferencias();
});

// Borrar las dos cookies y volver al estado inicial
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
