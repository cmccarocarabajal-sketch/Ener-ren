// app.js · La lógica de la app: navegación, visor 3D, RA, quiz, notas y PWA.
// Todo en JavaScript común, sin frameworks.

// ---------- 1. Guardado en localStorage ----------
// Todo se guarda bajo una sola clave. Solo queda en este dispositivo.
const CLAVE = "energiAR_v1";

function datosVacios() {
  return { cuidadosAceptados: false, mostrarNombres: true, notas: {}, quiz: {} };
}

function cargar() {
  try {
    const crudo = localStorage.getItem(CLAVE);
    if (!crudo) return datosVacios();
    return Object.assign(datosVacios(), JSON.parse(crudo));
  } catch (e) {
    // Si el JSON está roto o el navegador bloquea localStorage, arrancamos de cero
    return datosVacios();
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(datos));
    return true;
  } catch (e) {
    return false; // por ejemplo, en modo privado sin espacio
  }
}

let datos = cargar();
if (datos.mostrarNombres === undefined) datos.mostrarNombres = true;

// Íconos de cada tema (dibujos SVG, se ven igual en todos los celulares)
const ICONOS = {
  solar: { fondo: "linear-gradient(135deg,#FDE68A,#F59E0B)", svg: '<svg viewBox="0 0 48 48"><g stroke="#fff" stroke-width="3.5" stroke-linecap="round"><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"/></g><circle cx="24" cy="24" r="9" fill="#fff"/></svg>' },
  eolica: { fondo: "linear-gradient(135deg,#BAE6FD,#0EA5E9)", svg: '<svg viewBox="0 0 48 48"><path d="M23 18h2l2 28h-6z" fill="#fff"/><g fill="#fff"><path d="M24 18 22 2c3 0 5 3 4 8z"/><path d="M24 18l14 8c-1 3-4 4-8 1z"/><path d="M24 18 10 27c-1-3 0-5 4-7z"/></g><circle cx="24" cy="18" r="3" fill="#0369A1"/></svg>' },
  hidro: { fondo: "linear-gradient(135deg,#93C5FD,#2563EB)", svg: '<svg viewBox="0 0 48 48"><path d="M24 4c7 10 13 17 13 25a13 13 0 0 1-26 0C11 21 17 14 24 4z" fill="#fff"/><path d="M18 30a6 6 0 0 0 6 6" stroke="#2563EB" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' },
  biogas: { fondo: "linear-gradient(135deg,#BBF7D0,#16A34A)", svg: '<svg viewBox="0 0 48 48"><path d="M40 6C20 6 8 16 10 34c0 0 4-14 20-18C18 22 14 30 13 40c14 2 27-8 27-34z" fill="#fff"/></svg>' }
};
function iconoHTML(id, clase = "icono-tema") {
  const i = ICONOS[id];
  return `<span class="${clase}" style="background:${i.fondo}" aria-hidden="true">${i.svg}</span>`;
}


// ---------- 2. Atajos ----------
const $ = (sel) => document.querySelector(sel);
const visor = $("#visor");
let temaActual = null;
let volverATemaDespuesDeCuidados = null;

function horaCorta(iso) {
  const d = new Date(iso);
  return d.toLocaleString("es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

// ---------- 3. Navegación entre pantallas (con #hash, así anda el botón Atrás) ----------
function mostrarPantalla(nombre) {
  document.querySelectorAll(".pantalla").forEach((s) => (s.hidden = s.id !== "pantalla-" + nombre));
  document.querySelectorAll(".menu-abajo button").forEach((b) => {
    const activo = b.dataset.ir === nombre || (nombre === "tema" && b.dataset.ir === "inicio");
    b.classList.toggle("activo", activo);
  });
  window.scrollTo(0, 0);
}

function rutear() {
  const hash = location.hash.replace("#", "") || "inicio";
  const [pantalla, id] = hash.split("/");
  if (pantalla === "tema" && TEMAS.some((t) => t.id === id)) {
    abrirTema(id);
    mostrarPantalla("tema");
  } else if (pantalla === "cuidados") {
    prepararCuidados();
    mostrarPantalla("cuidados");
  } else if (pantalla === "notas") {
    pintarNotas();
    mostrarPantalla("notas");
  } else {
    pintarTemas();
    mostrarPantalla("inicio");
  }
}

window.addEventListener("hashchange", rutear);
document.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-ir]");
  if (btn) location.hash = btn.dataset.ir;
});

// ---------- 4. Lista de temas ----------
function pintarTemas() {
  const lista = $("#lista-temas");
  lista.innerHTML = "";
  TEMAS.forEach((t) => {
    const b = document.createElement("button");
    b.className = "tarjeta-tema";
    b.innerHTML = `${iconoHTML(t.id)}
      <span><strong>${t.nombre}</strong><small>${t.fuente} · ${t.transforma}</small></span>`;
    const q = datos.quiz[t.id];
    if (q) {
      const hecho = document.createElement("span");
      hecho.className = "hecho";
      hecho.textContent = `✅ ${q.puntaje}/3`;
      b.appendChild(hecho);
    }
    b.addEventListener("click", () => (location.hash = "tema/" + t.id));
    lista.appendChild(b);
  });
}

// ---------- 5. Pantalla de un tema ----------
function abrirTema(id) {
  const t = TEMAS.find((x) => x.id === id);
  temaActual = t;
  $("#tema-titulo").innerHTML = `<span class="titulo-tema">${iconoHTML(t.id)}<span>${t.nombre}</span></span>`;
  $("#tema-dato").textContent = `Fuente: ${t.fuente} · Transforma: ${t.transforma}`;
  $("#tema-ficha").innerHTML = `<p>${t.resumen}</p>` + t.ficha.map((p) => `<p>${p}</p>`).join("");

  // Real y digital
  $("#lista-real").innerHTML = "";
  $("#lista-digital").innerHTML = "";
  REAL_DIGITAL.real.forEach((txt) => agregarItem("#lista-real", txt));
  REAL_DIGITAL.digital.forEach((txt) => agregarItem("#lista-digital", txt.replace("La maqueta 3D:", "La maqueta 3D " + (t.art === "la" ? "de la " : "del ") + t.corto + ":")));
  $("#donde-real").textContent = `¿Y ${t.art === "la" ? "la" : "el"} de verdad? ${t.uno} ${t.corto} real ${t.art === "la" ? "la" : "lo"} podés encontrar ${t.dondeReal}`;

  // Visor 3D: cambiamos el modelo
  pintarBotonNombres();
  if (visor.getAttribute("src") !== rutaModelo(t)) {
    $("#cargando").hidden = false;
    visor.setAttribute("src", rutaModelo(t));
    visor.setAttribute("alt", "Modelo 3D de " + t.art + " " + t.corto);
    visor.setAttribute("camera-orbit", t.orbita);
  }
  $("#ar-error").hidden = true;
  revisarAR();

  pintarQuiz(t);
  $("#nota").value = datos.notas[t.id]?.texto || "";
  $("#nota-estado").textContent = datos.notas[t.id] ? "Guardado el " + horaCorta(datos.notas[t.id].actualizada) : "";
}

// Con nombres usamos el .glb con carteles; sin nombres, la versión limpia.
// Los carteles están dentro del modelo 3D, por eso también se ven en la RA (Android y iPhone).
function rutaModelo(t) {
  return datos.mostrarNombres ? t.modelo : t.modelo.replace(".glb", "-sin-nombres.glb");
}
function pintarBotonNombres() {
  const b = $("#btn-nombres");
  b.textContent = datos.mostrarNombres ? "🏷️ Nombres: sí" : "🏷️ Nombres: no";
  b.setAttribute("aria-pressed", String(datos.mostrarNombres));
}
$("#btn-nombres").addEventListener("click", (ev) => {
  ev.stopPropagation();
  datos.mostrarNombres = !datos.mostrarNombres;
  guardar();
  pintarBotonNombres();
  $("#cargando").hidden = false;
  visor.setAttribute("src", rutaModelo(temaActual));
});

function agregarItem(sel, txt) {
  const li = document.createElement("li");
  li.textContent = txt;
  $(sel).appendChild(li);
}

visor.addEventListener("load", () => {
  $("#cargando").hidden = true;
  revisarAR();
});
visor.addEventListener("error", () => {
  $("#cargando").textContent = "No se pudo cargar la maqueta 3D. Revisá la conexión la primera vez que abrís la app.";
});

// ---------- 6. Realidad aumentada ----------
// model-viewer nos dice si se puede abrir la RA con la propiedad canActivateAR.
// Si no se puede, escondemos el botón y mostramos una alternativa que explica por qué.
function motivoSinAR() {
  if (!window.isSecureContext) {
    return "La app no está abierta desde una dirección segura (https). Abrila desde la dirección de GitHub Pages, no con doble clic en el archivo.";
  }
  const ua = navigator.userAgent;
  const esCelu = /Android|iPhone|iPad|iPod/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  if (!esCelu) {
    return "Parece que estás en una computadora. La RA necesita la cámara trasera y los sensores de movimiento de un celular o una tablet.";
  }
  if (/Android/i.test(ua) && !/Chrome/i.test(ua)) {
    return "En Android la RA anda con Chrome. Probá abrir la app desde Chrome.";
  }
  return "Tu celular o tu navegador no tiene soporte de RA. Puede ser un modelo que no admite ARCore (Android) o ARKit (iPhone), o una versión vieja del sistema.";
}

let timerAR = null;
function revisarAR() {
  clearTimeout(timerAR);
  // model-viewer necesita un ratito para averiguar si hay RA; esperamos un poco antes de decidir
  timerAR = setTimeout(() => {
    const puede = !!visor.canActivateAR;
    $("#btn-ar").hidden = !puede;
    $("#sin-ar").hidden = puede;
    if (!puede) $("#sin-ar-motivo").textContent = motivoSinAR();
  }, 600);
}

$("#btn-ar").addEventListener("click", () => {
  // Antes de la primera vez, pasamos por la pantalla de cuidados
  if (!datos.cuidadosAceptados) {
    volverATemaDespuesDeCuidados = temaActual.id;
    location.hash = "cuidados";
    return;
  }
  $("#ar-error").hidden = true;
  visor.activateAR();
});

visor.addEventListener("ar-status", (ev) => {
  if (ev.detail.status === "failed") {
    const caja = $("#ar-error");
    caja.textContent = navigator.onLine
      ? "😕 No se pudo abrir la RA. Probá de nuevo con más luz, apuntando a una superficie con textura (una mesa o el piso) y moviendo el celu despacio."
      : "😕 No se pudo abrir la RA sin conexión. En algunos Android la RA usa la app de Google y necesita internet. Mientras tanto, podés usar el visor 3D.";
    caja.hidden = false;
  }
});

// ---------- 7. Quiz ----------
function pintarQuiz(t) {
  const form = $("#quiz");
  form.innerHTML = "";
  const previo = datos.quiz[t.id];
  t.quiz.forEach((q, i) => {
    const fs = document.createElement("fieldset");
    const lg = document.createElement("legend");
    lg.textContent = `${i + 1}. ${q.p}`;
    fs.appendChild(lg);
    q.o.forEach((op, j) => {
      const lab = document.createElement("label");
      lab.className = "opcion";
      const inp = document.createElement("input");
      inp.type = "radio";
      inp.name = "q" + i;
      inp.value = j;
      if (previo && previo.respuestas[i] === j) inp.checked = true;
      lab.append(inp, document.createTextNode(op));
      fs.appendChild(lab);
    });
    const ex = document.createElement("p");
    ex.className = "explicacion";
    ex.hidden = true;
    fs.appendChild(ex);
    form.appendChild(fs);
  });
  $("#quiz-resultado").textContent = previo ? `La última vez sacaste ${previo.puntaje}/3 (${horaCorta(previo.fecha)}).` : "";
  if (previo) corregir(false);
}

function corregir(guardarResultado = true) {
  const t = temaActual;
  const respuestas = t.quiz.map((_, i) => {
    const marcada = document.querySelector(`input[name="q${i}"]:checked`);
    return marcada ? Number(marcada.value) : null;
  });
  if (guardarResultado && respuestas.includes(null)) {
    $("#quiz-resultado").textContent = "Te falta contestar alguna pregunta. 😉";
    return;
  }
  let puntaje = 0;
  document.querySelectorAll("#quiz fieldset").forEach((fs, i) => {
    const q = t.quiz[i];
    fs.querySelectorAll(".opcion").forEach((lab, j) => {
      lab.classList.remove("bien", "mal");
      if (j === q.c) lab.classList.add("bien");
      else if (respuestas[i] === j) lab.classList.add("mal");
    });
    const ok = respuestas[i] === q.c;
    if (ok) puntaje++;
    const ex = fs.querySelector(".explicacion");
    ex.textContent = (ok ? "✅ ¡Bien! " : "❌ Casi. ") + q.e;
    ex.hidden = false;
  });
  if (guardarResultado) {
    datos.quiz[t.id] = { respuestas, puntaje, fecha: new Date().toISOString() };
    guardar();
    const msj = puntaje === 3 ? "¡Excelente! 🎉" : puntaje === 2 ? "¡Muy bien! Repasá la que te faltó." : "Leé de nuevo la ficha y volvé a intentar. 💪";
    $("#quiz-resultado").textContent = `Sacaste ${puntaje}/3. ${msj}`;
  }
}
$("#btn-corregir").addEventListener("click", () => corregir(true));

// ---------- 8. Notas (se guardan solas mientras escribís) ----------
let timerNota = null;
$("#nota").addEventListener("input", () => {
  clearTimeout(timerNota);
  $("#nota-estado").textContent = "Escribiendo…";
  timerNota = setTimeout(() => {
    const texto = $("#nota").value.trim();
    if (texto) datos.notas[temaActual.id] = { texto, actualizada: new Date().toISOString() };
    else delete datos.notas[temaActual.id];
    $("#nota-estado").textContent = guardar() ? "Guardado en este celular ✓" : "⚠️ No se pudo guardar (¿modo incógnito?).";
  }, 500);
});

// ---------- 9. Cuidados y permisos ----------
function prepararCuidados() {
  const chk = $("#chk-cuidados");
  chk.checked = datos.cuidadosAceptados;
  $("#btn-cuidados-ok").disabled = !chk.checked;
  $("#cuidados-nota").textContent = volverATemaDespuesDeCuidados
    ? "Antes de abrir la cámara por primera vez, leé estos cuidados. Después volvés a la maqueta."
    : "";
}
$("#chk-cuidados").addEventListener("change", (e) => ($("#btn-cuidados-ok").disabled = !e.target.checked));
$("#btn-cuidados-ok").addEventListener("click", () => {
  datos.cuidadosAceptados = true;
  guardar();
  if (volverATemaDespuesDeCuidados) {
    const id = volverATemaDespuesDeCuidados;
    volverATemaDespuesDeCuidados = null;
    location.hash = "tema/" + id;
    // El navegador pide que la RA se abra con un toque del usuario, así que avisamos
    setTimeout(() => {
      const caja = $("#ar-error");
      caja.textContent = "👍 ¡Listo! Ahora tocá «Ver en mi habitación» y aceptá el permiso de la cámara.";
      caja.hidden = false;
    }, 50);
  } else {
    location.hash = "inicio";
  }
});

// ---------- 10. Mis notas: resumen, exportar e importar JSON ----------
function pintarNotas() {
  const cont = $("#resumen-notas");
  cont.innerHTML = "";
  let hayAlgo = false;
  TEMAS.forEach((t) => {
    const nota = datos.notas[t.id];
    const q = datos.quiz[t.id];
    if (!nota && !q) return;
    hayAlgo = true;
    const art = document.createElement("article");
    art.className = "caja nota-resumen";
    const h = document.createElement("h3");
    h.innerHTML = `<span class="titulo-tema">${iconoHTML(t.id)}<span></span></span>`;
    h.querySelector(".titulo-tema > span:last-child").textContent = t.nombre;
    art.appendChild(h);
    if (q) {
      const p = document.createElement("p");
      p.className = "chico";
      p.textContent = `Quiz: ${q.puntaje}/3 · ${horaCorta(q.fecha)}`;
      art.appendChild(p);
    }
    if (nota) {
      const p = document.createElement("p");
      p.textContent = nota.texto; // textContent: lo que escribió el estudiante nunca se interpreta como HTML
      art.appendChild(p);
    }
    cont.appendChild(art);
  });
  if (!hayAlgo) cont.innerHTML = '<p class="caja">Todavía no guardaste notas ni hiciste ningún quiz. ¡Elegí un tema para arrancar!</p>';
  $("#io-estado").textContent = "";
  reiniciarBorrar();
}

function armarExport() {
  return {
    app: "energiar",
    formato: 1,
    exportado: new Date().toISOString(),
    notas: datos.notas,
    quiz: datos.quiz
  };
}

$("#btn-exportar").addEventListener("click", () => {
  const texto = JSON.stringify(armarExport(), null, 2);
  const blob = new Blob([texto], { type: "application/json" });
  const fecha = new Date().toISOString().slice(0, 10);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `energiar-notas-${fecha}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  $("#io-estado").textContent = "✅ Listo: se descargó el archivo JSON.";
});

// En celulares que lo permiten, sumamos un botón para compartir el JSON (WhatsApp, correo, Drive)
(function botonCompartir() {
  try {
    const prueba = new File(["{}"], "x.json", { type: "application/json" });
    if (!navigator.canShare || !navigator.canShare({ files: [prueba] })) return;
  } catch (e) { return; }
  const b = document.createElement("button");
  b.className = "btn-secundario";
  b.textContent = "📤 Compartir JSON";
  b.addEventListener("click", async () => {
    const archivo = new File([JSON.stringify(armarExport(), null, 2)], "energiar-notas.json", { type: "application/json" });
    try {
      await navigator.share({ files: [archivo], title: "Mis notas de EnergiAR" });
      $("#io-estado").textContent = "✅ Compartido.";
    } catch (e) { /* si cancelás, no pasa nada */ }
  });
  $(".botonera").appendChild(b);
})();

$("#input-importar").addEventListener("change", async (ev) => {
  const archivo = ev.target.files[0];
  ev.target.value = ""; // así se puede volver a elegir el mismo archivo
  if (!archivo) return;
  const estado = $("#io-estado");
  try {
    const obj = JSON.parse(await archivo.text());
    if (obj.app !== "energiar" || typeof obj.notas !== "object" || typeof obj.quiz !== "object") {
      throw new Error("formato");
    }
    const ids = TEMAS.map((t) => t.id);
    let cuantos = 0;
    // Solo copiamos lo que tiene la forma correcta y es de un tema que existe
    for (const [id, n] of Object.entries(obj.notas || {})) {
      if (ids.includes(id) && n && typeof n.texto === "string") {
        datos.notas[id] = { texto: n.texto.slice(0, 2000), actualizada: String(n.actualizada || new Date().toISOString()) };
        cuantos++;
      }
    }
    for (const [id, q] of Object.entries(obj.quiz || {})) {
      if (ids.includes(id) && q && Array.isArray(q.respuestas) && Number.isInteger(q.puntaje)) {
        datos.quiz[id] = {
          respuestas: q.respuestas.slice(0, 3).map((r) => (Number.isInteger(r) ? r : null)),
          puntaje: Math.max(0, Math.min(3, q.puntaje)),
          fecha: String(q.fecha || new Date().toISOString())
        };
        cuantos++;
      }
    }
    guardar();
    pintarNotas();
    estado.textContent = `✅ Importado: ${cuantos} dato(s). Si había notas del mismo tema, se reemplazaron por las del archivo.`;
  } catch (e) {
    estado.textContent = "❌ Ese archivo no es un JSON exportado desde esta app.";
  }
});

// Borrar todo, en dos toques (así no se borra sin querer)
let confirmarBorrar = false;
function reiniciarBorrar() {
  confirmarBorrar = false;
  $("#btn-borrar").textContent = "🗑️ Borrar todo de este dispositivo";
}
$("#btn-borrar").addEventListener("click", () => {
  if (!confirmarBorrar) {
    confirmarBorrar = true;
    $("#btn-borrar").textContent = "⚠️ Tocá otra vez para borrar (exportá antes si querés guardarlo)";
    return;
  }
  datos = datosVacios();
  guardar();
  pintarNotas();
  $("#io-estado").textContent = "Se borró todo lo guardado en este dispositivo.";
});

// ---------- 11. Aviso sin conexión ----------
function actualizarOnline() {
  $("#aviso-offline").hidden = navigator.onLine;
}
window.addEventListener("online", actualizarOnline);
window.addEventListener("offline", actualizarOnline);
actualizarOnline();

// ---------- 12. Arranque ----------
rutear();

// ---------- 13. Service worker (PWA) ----------
// Solo se registra si el navegador lo admite y la página está en https (o en localhost con Live Server)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      // Si ya había una versión instalada y llega una nueva, avisamos
      reg.addEventListener("updatefound", () => {
        const nuevo = reg.installing;
        nuevo.addEventListener("statechange", () => {
          if (nuevo.state === "installed" && navigator.serviceWorker.controller) {
            $("#aviso-update").hidden = false;
          }
        });
      });
    }).catch((err) => console.warn("No se pudo registrar el service worker:", err));
  });
  $("#aviso-update").addEventListener("click", () => location.reload());
}
