/* ============================================================
   LO QUE PUEDES EDITAR
   ============================================================ */

// Momento de apertura: 1 de enero de 2027, 00:00:00 en Colombia (UTC-5)
const APERTURA = Date.parse("2027-01-01T00:00:00-05:00");

const CANCION = {
  reproductor: "spotify",                 // "spotify" o "mp3"
  spotifyId: "6dlZryuz7NIz20faRoZV4k",    // YOKO, sencillo de Álvaro Díaz
  mp3: "./assets/yoko.mp3",
};

// Un pie de foto por cada foto, en orden. Ejemplo:
// pies: ["Nuestra primera salida", "Ese atardecer"]
// Las fotos se buscan solas: assets/marzo.jpg, assets/marzo-2.jpg, assets/marzo-3.jpg...
const MESES = [
  { archivo: "marzo",      nombre: "Marzo",      pies: [""] },
  { archivo: "abril",      nombre: "Abril",      pies: [""] },
  { archivo: "mayo",       nombre: "Mayo",       pies: [""] },
  { archivo: "junio",      nombre: "Junio",      pies: [""] },
  { archivo: "julio",      nombre: "Julio",      pies: [""] },
  { archivo: "agosto",     nombre: "Agosto",     pies: [""] },
  { archivo: "septiembre", nombre: "Septiembre", pies: [""] },
  { archivo: "octubre",    nombre: "Octubre",    pies: [""] },
  { archivo: "noviembre",  nombre: "Noviembre",  pies: [""] },
  { archivo: "diciembre",  nombre: "Diciembre",  pies: [""] },
];
const MAX_FOTOS_POR_MES = 12;

/* ============================================================
   DE AQUÍ PARA ABAJO NO HACE FALTA TOCAR NADA
   ============================================================ */

const $ = (id) => document.getElementById(id);
const calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// ?preview=true   abre de una vez
// ?preview=cuenta simula los últimos 10 segundos
const preview = new URLSearchParams(location.search).get("preview");
const enPrueba = preview === "true" || preview === "cuenta";
const meta = preview === "cuenta" ? Date.now() + 10500 : APERTURA;

/* ---------- Hora ---------- */
// Si el reloj del celular está muy corrido (o lo adelantaron), se usa la hora del servidor.
let desfase = 0;
async function sincronizar() {
  if (enPrueba) return;
  try {
    const r = await fetch(`./?h=${Date.now()}`, { method: "HEAD", cache: "no-store" });
    const servidor = Date.parse(r.headers.get("date"));
    const dif = servidor - Date.now();
    if (Number.isFinite(dif)) desfase = Math.abs(dif) > 15 * 60e3 ? dif : 0;
  } catch { /* sin conexión: vale el reloj del dispositivo */ }
}
const faltan = () => meta - (Date.now() + desfase);

/* ---------- Cuenta regresiva ---------- */
let abierta = false;
let reloj;
const luces = document.querySelector(".luces");

function pintar() {
  if (abierta) return;
  const ms = faltan();
  const s = Math.max(0, Math.ceil(ms / 1000));
  const dos = (n) => String(n).padStart(2, "0");
  $("horas").textContent = dos(Math.floor(s / 3600));
  $("minutos").textContent = dos(Math.floor(s / 60) % 60);
  $("segundos").textContent = dos(s % 60);
  // Las luces empiezan lejos y se acercan durante las últimas 6 horas
  const tramo = preview === "cuenta" ? 10e3 : 6 * 3600e3;
  luces.style.setProperty("--d", `${6 + 38 * Math.min(1, Math.max(0, ms) / tramo)}%`);
  if (ms <= 0) abrir();
}

async function abrir() {
  if (abierta) return;
  abierta = true;
  clearInterval(reloj);
  luces.classList.add("juntas");
  luces.style.setProperty("--d", "0%");
  await esperar(calma ? 0 : 950);
  $("destello").classList.add("brilla");
  await esperar(calma ? 0 : 550);
  $("experiencia").hidden = false;
  $("espera").classList.add("fuera");
  document.body.classList.remove("bloqueada");
  scrollTo(0, 0);
  montarCancion();
  observar();
  confeti(130);
  await esperar(1000);
  $("espera").hidden = true;
}

/* ---------- Cielo ---------- */
function cielo() {
  const lienzo = $("estrellas"), ctx = lienzo.getContext("2d");
  let estrellas = [], ancho = 0, alto = 0;
  function medir() {
    const nuevo = lienzo.clientWidth;
    if (nuevo === ancho && Math.abs(lienzo.clientHeight - alto) < 120) return;
    ancho = nuevo; alto = lienzo.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    estrellas = Array.from({ length: Math.min(190, Math.round(ancho * alto / 5200)) }, () => ({
      x: Math.random() * ancho, y: Math.random() * alto,
      r: .4 + Math.random() ** 3 * 1.5, f: Math.random() * 6.28, v: .3 + Math.random() * .8,
      c: Math.random() < .22 ? "#f7d08a" : "#f1ecff",
    }));
    dibujar(0);
  }
  function dibujar(t) {
    ctx.clearRect(0, 0, ancho, alto);
    for (const e of estrellas) {
      const caida = 1 - .75 * (e.y / alto); // menos brillo hacia abajo, donde va el texto
      ctx.globalAlpha = caida * (.45 + .35 * Math.sin(e.f + t / 1000 * e.v));
      ctx.fillStyle = e.c;
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, 6.29); ctx.fill();
    }
  }
  let ultimo = 0;
  function ciclo(t) {
    if (t - ultimo > 45 && scrollY < alto) { dibujar(t); ultimo = t; }
    requestAnimationFrame(ciclo);
  }
  medir();
  addEventListener("resize", medir);
  if (!calma) requestAnimationFrame(ciclo);
}

/* ---------- Confeti ---------- */
function confeti(cantidad) {
  if (calma) return;
  const lienzo = $("confeti"), ctx = lienzo.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = innerWidth, h = innerHeight;
  lienzo.width = w * dpr; lienzo.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colores = ["#f7d08a", "#f3a0a8", "#fff3dc", "#c9b6ee", "#ffb98a"];
  const piezas = Array.from({ length: cantidad }, () => ({
    x: Math.random() * w, y: -20 - Math.random() * h * .7,
    vy: 70 + Math.random() * 90, a: Math.random() * 6.28, va: 1 + Math.random() * 3,
    t: 4 + Math.random() * 5, c: colores[Math.floor(Math.random() * colores.length)],
  }));
  const inicio = performance.now(); let antes = inicio;
  (function cuadro(ahora) {
    const dt = Math.min(.05, Math.max(0, (ahora - antes) / 1000)); antes = ahora;
    const vida = (ahora - inicio) / 1000;
    ctx.clearRect(0, 0, w, h);
    if (vida > 9) return;
    ctx.globalAlpha = Math.min(1, (9 - vida) / 2);
    for (const p of piezas) {
      p.y += p.vy * dt; p.a += p.va * dt; p.x += Math.sin(p.a) * 22 * dt;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, Math.cos(p.a * 1.7));
      ctx.fillStyle = p.c; ctx.fillRect(-p.t / 2, -p.t / 2, p.t, p.t * .7); ctx.restore();
    }
    requestAnimationFrame(cuadro);
  })(inicio);
}

/* ---------- Carta y amanecer ---------- */
function prepararCarta() {
  const p = $("mensaje");
  const frases = p.textContent.match(/[^.;]+[.;]\s*/g);
  p.replaceChildren(...frases.map((texto, i) => {
    const s = document.createElement("span");
    s.className = "frase"; s.textContent = texto;
    s.style.transitionDelay = `${.9 + i * .85}s`;
    return s;
  }));
}
function observar() {
  requestAnimationFrame(() => requestAnimationFrame(() => $("carta").classList.add("visible")));
  const ob = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    ob.disconnect();
    $("amanecer").classList.add("visible");
    confeti(80);
  }, { threshold: .4 });
  ob.observe(document.querySelector(".horizonte"));
}

/* ---------- Canción ---------- */
function montarCancion() {
  const caja = $("reproductor");
  if (CANCION.reproductor === "mp3") {
    caja.innerHTML = `<div class="mp3"><strong>Yoko</strong><span>Álvaro Díaz</span><audio controls preload="metadata" src="${CANCION.mp3}"></audio></div>`;
    return;
  }
  caja.innerHTML = `
    <iframe title="Yoko, de Álvaro Díaz, en Spotify" src="https://open.spotify.com/embed/track/${CANCION.spotifyId}?theme=0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
    <a href="https://open.spotify.com/track/${CANCION.spotifyId}" target="_blank" rel="noopener">Escuchar completa en Spotify</a>`;
}

/* ---------- Sobres ---------- */
function mezclar(a, b, t) {
  const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = n(a), B = n(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(" ")})`;
}
const hex = (rgb) => "#" + rgb.match(/\d+/g).map((v) => (+v).toString(16).padStart(2, "0")).join("");

function crearSobres() {
  MESES.forEach((mes, i) => {
    // Del lavanda de la noche al durazno del amanecer
    const t = i / (MESES.length - 1);
    const c = hex(t < .5 ? mezclar("#b9abe3", "#f0a9b8", t * 2) : mezclar("#f0a9b8", "#ffd2a0", t * 2 - 1));
    const li = document.createElement("li");
    li.innerHTML = `<button class="sobre" type="button" aria-label="Abrir ${mes.nombre}">
      <span class="fondo"></span><span class="tarjeta"></span><span class="frente"></span>
      <span class="nombre">${mes.nombre}</span><span class="solapa"></span><span class="sello"></span></button>`;
    const b = li.firstElementChild;
    b.style.setProperty("--c", c);
    b.style.setProperty("--c-med", mezclar(c, "#7a3350", .16));
    b.style.setProperty("--c-osc", mezclar(c, "#3a1f45", .45));
    b.addEventListener("click", async () => {
      const nuevo = !b.classList.contains("abierto");
      b.classList.add("abierto");
      buscarFotos(i); // empieza a cargar mientras se abre el sobre
      if (nuevo && !calma) await esperar(620);
      mostrarMes(i);
    });
    mes.boton = b;
    $("sobres").append(li);
  });
}

/* ---------- Fotos ---------- */
const cargar = (src) => new Promise((ok) => {
  const img = new Image();
  img.onload = () => ok(true); img.onerror = () => ok(false);
  img.src = src;
});
function buscarFotos(i) {
  const mes = MESES[i];
  return mes.fotos ??= (async () => {
    const lista = [];
    for (let n = 1; n <= MAX_FOTOS_POR_MES; n++) {
      const src = `./assets/${mes.archivo}${n > 1 ? `-${n}` : ""}.jpg`;
      if (!(await cargar(src))) break;
      lista.push(src);
    }
    if (!lista.length) mes.fotos = null; // permite reintentar si falló la conexión
    return lista;
  })();
}

/* ---------- Visor ---------- */
const visor = $("visor"), carrete = $("carrete");
let actual = 0, foto = 0, total = 0;

async function mostrarMes(i) {
  actual = i; foto = 0; total = 0;
  const mes = MESES[i];
  mes.boton.classList.add("abierto");
  $("visor-mes").textContent = mes.nombre;
  $("visor-pie").textContent = "";
  carrete.replaceChildren(); $("puntos").replaceChildren();
  $("foto-ant").hidden = $("foto-sig").hidden = true;
  const ant = MESES[i - 1], sig = MESES[i + 1];
  $("mes-ant").textContent = ant?.nombre ?? ""; $("mes-ant").style.visibility = ant ? "" : "hidden";
  $("mes-sig").textContent = sig?.nombre ?? ""; $("mes-sig").style.visibility = sig ? "" : "hidden";
  if (!visor.open) { visor.showModal(); document.documentElement.classList.add("visor-abierto"); }
  const pol = $("polaroid");
  pol.classList.remove("sale"); void pol.offsetWidth; pol.classList.add("sale");

  const fotos = await buscarFotos(i);
  if (actual !== i || !visor.open) return; // cambió de mes mientras cargaba
  total = fotos.length;
  if (!total) {
    const d = document.createElement("div");
    d.className = "foto vacia";
    d.textContent = enPrueba ? `Falta la foto assets/${mes.archivo}.jpg` : "No se pudo cargar la foto. Cierra y vuelve a abrir el sobre.";
    carrete.replaceChildren(d);
    return;
  }
  carrete.replaceChildren(...fotos.map((src, n) => {
    const d = document.createElement("div"); d.className = "foto";
    const velo = new Image(); velo.className = "velo"; velo.alt = ""; velo.src = src;
    const img = new Image(); img.className = "imagen"; img.src = src;
    img.alt = mes.pies[n] || `Foto ${n + 1} de ${mes.nombre}`;
    d.append(velo, img); return d;
  }));
  carrete.scrollLeft = 0;
  if (total > 1) $("puntos").replaceChildren(...fotos.map(() => document.createElement("i")));
  pintarFoto();
  if (sig) buscarFotos(i + 1);
}
function pintarFoto() {
  $("visor-pie").textContent = MESES[actual].pies[foto] ?? "";
  [...$("puntos").children].forEach((p, n) => p.classList.toggle("activo", n === foto));
  $("foto-ant").hidden = total < 2 || foto === 0;
  $("foto-sig").hidden = total < 2 || foto === total - 1;
}
const irA = (n) => carrete.scrollTo({ left: n * carrete.clientWidth, behavior: calma ? "auto" : "smooth" });

carrete.addEventListener("scroll", () => {
  const n = Math.round(carrete.scrollLeft / carrete.clientWidth);
  if (total && n !== foto && n >= 0 && n < total) { foto = n; pintarFoto(); }
}, { passive: true });
$("foto-ant").onclick = () => irA(foto - 1);
$("foto-sig").onclick = () => irA(foto + 1);
$("mes-ant").onclick = () => mostrarMes(actual - 1);
$("mes-sig").onclick = () => mostrarMes(actual + 1);
$("cerrar").onclick = () => visor.close();
visor.addEventListener("click", (e) => { if (e.target === visor || e.target.classList.contains("visor-caja")) visor.close(); });
visor.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" && foto < total - 1) { e.preventDefault(); irA(foto + 1); }
  if (e.key === "ArrowLeft" && foto > 0) { e.preventDefault(); irA(foto - 1); }
});
visor.addEventListener("close", () => {
  document.documentElement.classList.remove("visor-abierto");
  MESES[actual].boton.focus({ preventScroll: true });
});

/* ---------- Inicio ---------- */
(async function iniciar() {
  history.scrollRestoration = "manual";
  cielo(); prepararCarta(); crearSobres();
  if (preview === "true") return abrir();
  if (faltan() <= 0) await Promise.race([sincronizar(), esperar(4000)]); // confirma antes de abrir
  else sincronizar().then(pintar);
  pintar();
  if (!abierta) reloj = setInterval(pintar, 250);
  document.addEventListener("visibilitychange", async () => {
    if (document.hidden || abierta) return;
    await Promise.race([sincronizar(), esperar(3000)]);
    pintar();
  });
})();
