/*
  Tarea 8 · DWEC · Oliver Montes Marcos
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?
console.log("Ha llegado:", location.search);

// URLSearchParams la separa en pares nombre → valor y decodifica las tildes y los espacios
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

// La consulta tal cual llega
const consulta = document.querySelector("#consulta");
consulta.textContent = location.search === "" ? "(nada)" : location.search;

// Una fila por cada par. textContent: son datos de fuera, nada de innerHTML
const datos = document.querySelector("#datos");
let total = 0;

for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");
  const th = document.createElement("th");
  const td = document.createElement("td");
  th.scope = "row";
  th.textContent = campo;
  td.textContent = valor;
  fila.append(th, td);
  datos.append(fila);
  total++;
  console.log(`Fila: ${campo} = ${valor}`);
}

// Si no ha llegado nada, un aviso
if (total === 0) {
  const aviso = document.createElement("div");
  aviso.className = "alert alert-warning mt-3";
  aviso.textContent = "No ha llegado ningún dato. Rellena el formulario y envíalo.";
  datos.closest("table").after(aviso);
  console.log("No ha llegado ningún dato");
} else {
  console.log(`Han llegado ${total} datos`);
}
