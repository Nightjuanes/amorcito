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

// "fecha" sale de los datos de cada foto. En "pie" puedes escribir una frase corta (opcional).
// "nota" es el texto que sale primero de cada sobre.
// Para quitar una foto, borra su línea. Para agregar, guarda el archivo en assets/ y suma una línea.
const MESES = [
  { nombre: "Marzo",
    nota: "Nos conocimos un 4 de marzo. Empezamos a hablar y te me hiciste una mujer muy bonita. Todo pasó tan rápido que viajamos a Villa de Leyva y conecté de una forma que nunca antes. Le hiciste un clic a mi vida.",
    fotos: [
    { archivo: "marzo.jpg", fecha: "22 de marzo", pie: "" },
    { archivo: "marzo-2.jpg", fecha: "22 de marzo", pie: "" },
    { archivo: "marzo-3.jpg", fecha: "22 de marzo", pie: "" },
  ] },
  { nombre: "Abril",
    nota: "No encontré muchas fotos, pero salimos de rumba y cada vez me encantabas más.",
    fotos: [
    { archivo: "abril.jpg", fecha: "19 de abril", pie: "" },
    { archivo: "abril.mp4", fecha: "19 de abril", pie: "" },
  ] },
  { nombre: "Mayo",
    nota: "El 22 de mayo, la fecha en que te pedí ser mi novia. Una fecha que va a quedar marcada en nuestras vidas, donde oficialmente te volviste mi novia.",
    fotos: [
    { archivo: "mayo.jpg", fecha: "22 de mayo", pie: "" },
    { archivo: "mayo-2.jpg", fecha: "22 de mayo", pie: "" },
    { archivo: "mayo-3.jpg", fecha: "22 de mayo", pie: "" },
  ] },
  { nombre: "Junio",
    nota: "Un mes de muchos viajes. Empezamos conociendo mi casa, donde la pasamos muy bien y le caíste muy bien a mi familia. Cada vez más convencido de que eres el amor de mi vida. Además nos fuimos a la costa y disfrutamos un montón en familia.",
    fotos: [
    { archivo: "junio.jpg", fecha: "13 de junio", pie: "" },
    { archivo: "junio-2.jpg", fecha: "13 de junio", pie: "" },
    { archivo: "junio-3.jpg", fecha: "14 de junio", pie: "" },
    { archivo: "junio-4.jpg", fecha: "25 de junio", pie: "" },
    { archivo: "junio-5.jpg", fecha: "26 de junio", pie: "" },
    { archivo: "junio-6.jpg", fecha: "27 de junio", pie: "" },
    { archivo: "junio-7.jpg", fecha: "28 de junio", pie: "" },
    { archivo: "junio-8.jpg", fecha: "29 de junio", pie: "" },
    { archivo: "junio-9.jpg", fecha: "29 de junio", pie: "" },
  ] },
  { nombre: "Julio",
    nota: "El mes donde empezamos la relación a distancia. Me acompañaste en mi cumpleaños y lo hiciste sentir una fecha especial, aun estando lejos de casa.",
    fotos: [
    { archivo: "julio.jpg", fecha: "25 de julio", pie: "" },
    { archivo: "julio-2.jpg", fecha: "25 de julio", pie: "" },
    { archivo: "julio-3.jpg", fecha: "25 de julio", pie: "" },
  ] },
  { nombre: "Agosto",
    nota: "Cumplimos una experiencia muy bonita, que fue montar en globo. La pasamos muy chévere, y es una de esas experiencias únicas.",
    fotos: [
    { archivo: "agosto.jpg", fecha: "1 de agosto", pie: "" },
    { archivo: "agosto-2.jpg", fecha: "1 de agosto", pie: "" },
    { archivo: "agosto-3.jpg", fecha: "1 de agosto", pie: "" },
    { archivo: "agosto-4.jpg", fecha: "1 de agosto", pie: "" },
    { archivo: "agosto-5.jpg", fecha: "2 de agosto", pie: "" },
  ] },
  { nombre: "Septiembre",
    nota: "¡Escapadita a Colombia! Fue el cumple de mi mamá, viniste con nosotros y la pasamos genial. Tuvimos nuestro festival, y fue una gran alegría en ese tiempo en México.",
    fotos: [
    { archivo: "septiembre.jpg", fecha: "6 de septiembre", pie: "" },
    { archivo: "septiembre-2.jpg", fecha: "6 de septiembre", pie: "" },
    { archivo: "septiembre-3.jpg", fecha: "6 de septiembre", pie: "" },
    { archivo: "septiembre-4.jpg", fecha: "6 de septiembre", pie: "" },
    { archivo: "septiembre-5.jpg", fecha: "11 de septiembre", pie: "" },
    { archivo: "septiembre-6.jpg", fecha: "12 de septiembre", pie: "" },
    { archivo: "septiembre-7.jpg", fecha: "12 de septiembre", pie: "" },
  ] },
  { nombre: "Octubre",
    nota: "Disfrazados juntos, donde nos veíamos hermosos. Nos vimos y acabamos ese tiempo de distancia que tuvimos.",
    fotos: [
    { archivo: "octubre.jpg", fecha: "31 de octubre", pie: "" },
    { archivo: "octubre-2.jpg", fecha: "31 de octubre", pie: "" },
    { archivo: "octubre-3.jpg", fecha: "31 de octubre", pie: "" },
  ] },
  { nombre: "Noviembre",
    nota: "¡Cumple de mi amorcito hermoso! Se pasó bonito, y todo para hacerte sentir especial.",
    fotos: [
    { archivo: "noviembre.jpg", fecha: "7 de noviembre", pie: "" },
    { archivo: "noviembre-2.jpg", fecha: "7 de noviembre", pie: "" },
    { archivo: "noviembre-3.jpg", fecha: "11 de noviembre", pie: "" },
    { archivo: "noviembre-4.jpg", fecha: "15 de noviembre", pie: "" },
    { archivo: "noviembre-5.jpg", fecha: "22 de noviembre", pie: "" },
  ] },
  { nombre: "Diciembre",
    nota: "Conocí de dónde eres, tus raíces y tu lugar especial. Compartimos navidades y vimos un alumbrado navideño muy bonito.",
    fotos: [
    { archivo: "diciembre.jpg", fecha: "13 de diciembre", pie: "" },
    { archivo: "diciembre-2.jpg", fecha: "14 de diciembre", pie: "" },
    { archivo: "diciembre-3.jpg", fecha: "18 de diciembre", pie: "" },
  ] },
];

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
  montarCancion();
  ir(0, 0);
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
    if (t - ultimo > 45) { dibujar(t); ultimo = t; }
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
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function tramo(colores, t) { // color dentro de una escala, t de 0 a 1
  const p = t * (colores.length - 1), i = Math.min(colores.length - 2, Math.floor(p));
  return mezclar(colores[i], colores[i + 1], p - i);
}
function vestirSobre(el, i) { // del lavanda de la noche al durazno del amanecer
  const c = tramo(["#b9abe3", "#f0a9b8", "#ffd2a0"], i / (MESES.length - 1));
  el.classList.add("sobre");
  el.innerHTML = `<span class="fondo"></span><span class="tarjeta"></span><span class="frente"></span>
    <span class="nombre">${MESES[i].nombre}</span><span class="solapa"></span><span class="sello"></span>`;
  el.style.setProperty("--c", c);
  el.style.setProperty("--c-med", mezclar(c, "#7a3350", .16));
  el.style.setProperty("--c-osc", mezclar(c, "#3a1f45", .45));
  return el;
}

/* ---------- Armar los meses ---------- */
const exp = $("experiencia"), indice = $("indice");

function crearMeses() {
  MESES.forEach((mes, m) => {
    const lam = document.createElement("section");
    lam.className = "lamina mes";
    lam.innerHTML = `<h2>${mes.nombre}</h2><div class="pila"></div>`;
    const pila = lam.lastElementChild;
    mes.piezas = [{ nota: mes.nota }, ...mes.fotos].map((f, n) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid" + (n ? "" : " nota del-sobre");
      const lado = (n + m) % 2 ? 1 : -1;
      fig.style.setProperty("--r", `${lado * (1.2 + (n * 7 % 4) * .8)}deg`);
      fig.style.setProperty("--x", `${lado * (n * 5 % 3) * 3}px`);
      fig.style.setProperty("--y", `${(n * 3 % 5 - 2) * 3}px`);
      if (!n) { // la nota que sale del sobre
        const p = document.createElement("p");
        p.textContent = f.nota;
        fig.append(p); pila.append(fig);
        return { fig, lista: Promise.resolve() };
      }
      const video = /\.(mp4|mov)$/i.test(f.archivo);
      const medio = document.createElement(video ? "video" : "img");
      if (video) { medio.muted = medio.loop = medio.playsInline = true; medio.setAttribute("playsinline", ""); medio.preload = "none"; }
      else { medio.alt = f.pie || `Foto del ${f.fecha}`; medio.draggable = false; }
      const pie = document.createElement("figcaption");
      pie.textContent = f.pie || f.fecha;
      if (f.pie) { const s = document.createElement("small"); s.textContent = f.fecha; pie.append(s); }
      fig.append(medio, pie);
      pila.append(fig);
      return { fig, medio, video, src: `./assets/${f.archivo}` };
    });
    mes.sobre = vestirSobre(document.createElement("div"), m);
    pila.append(mes.sobre);
    $("amanecer").before(lam);
    mes.lamina = lam;

    const li = document.createElement("li");
    const b = vestirSobre(document.createElement("button"), m);
    b.type = "button";
    b.onclick = () => { indice.close(); ir(laminas.indexOf(lam), 0); };
    li.append(b); $("sobres").append(li);
  });
}
function cargar(p) {
  return p.lista ??= (async () => {
    p.medio.src = p.src;
    if (p.video) {
      p.medio.preload = "auto";
      await new Promise((r) => { p.medio.onloadeddata = p.medio.onerror = r; });
    } else await p.medio.decode().catch(() => {});
  })();
}

/* ---------- Navegación ---------- */
let laminas = [], piezas = [], en = 0, foto = 0, turno = 0;
const mesDe = (i) => MESES.find((m) => m.lamina === laminas[i]);
const pasos = (i) => mesDe(i)?.piezas.length ?? 1;

async function ir(i, f) {
  const mio = ++turno, mes = mesDe(i), llega = i !== en || !laminas[i].classList.contains("activa");
  en = i; foto = f;
  laminas.forEach((l, n) => {
    l.classList.toggle("activa", n === i);
    l.classList.toggle("pasada", n < i);
    l.inert = n !== i;
  });
  const t = i / (laminas.length - 1), fin = i === laminas.length - 1;
  exp.style.backgroundColor = tramo(["#14122b", "#1f1738", "#3a1f45", "#7a3350", "#b8566a"], t);
  $("estrellas").style.opacity = Math.max(0, 1 - t * 1.5);
  exp.classList.toggle("al-final", fin);
  document.querySelector('meta[name="theme-color"]').content = fin ? "#b8566a" : exp.style.backgroundColor;
  $("anterior").disabled = i === 0 && f === 0;
  $("siguiente").disabled = fin;
  [...$("avance").children].forEach((b, n) => b.style.setProperty("--p", n < i ? 1 : n > i ? 0 : (f + 1) / pasos(i)));
  if (fin && llega) setTimeout(() => mio === turno && confeti(90), 700);

  MESES.forEach((m) => m.piezas.forEach((p) => p.video && p.medio.pause()));
  if (!mes) { piezas.slice(0, 4).forEach(cargar); return; }

  const p = mes.piezas[f];
  const sobre = llega && f === 0; // al entrar al mes, la nota sale del sobre
  if (sobre) {
    mes.piezas.forEach((q) => q.fig.classList.remove("puesta"));
    mes.sobre.classList.remove("ido", "abierto");
  } else mes.sobre.classList.add("ido");
  const donde = piezas.indexOf(p);
  const lista = cargar(p).then(() => { piezas.slice(donde + 1, donde + 5).forEach(cargar); });
  if (sobre) {
    await esperar(calma ? 0 : 650); if (mio !== turno) return;
    mes.sobre.classList.add("abierto");
    await esperar(calma ? 0 : 600);
  }
  await Promise.race([lista, esperar(8000)]);
  if (mio !== turno) return;
  mes.sobre.classList.add("ido");
  mes.piezas.forEach((q, n) => q.fig.classList.toggle("puesta", n <= f));
  if (p.video) p.medio.play().catch(() => {});
}
function siguiente() {
  if (foto < pasos(en) - 1) ir(en, foto + 1);
  else if (en < laminas.length - 1) ir(en + 1, 0);
}
function anterior() {
  if (foto > 0) ir(en, foto - 1);
  else if (en > 0) ir(en - 1, pasos(en - 1) - 1);
}

function conectar() {
  laminas = [...document.querySelectorAll(".lamina")];
  piezas = MESES.flatMap((m) => m.piezas);
  $("avance").replaceChildren(...laminas.map(() => document.createElement("i")));
  $("siguiente").onclick = siguiente;
  $("anterior").onclick = anterior;
  $("repetir").onclick = () => ir(0, 0);
  $("ver-meses").onclick = () => indice.showModal();
  $("cerrar").onclick = () => indice.close();
  addEventListener("keydown", (e) => {
    if (!abierta || indice.open) return;
    if (e.key === "ArrowRight") siguiente();
    if (e.key === "ArrowLeft") anterior();
  });
  // Deslizar, o tocar el lado derecho / izquierdo de la pantalla
  let x0 = null, y0 = 0;
  exp.addEventListener("pointerdown", (e) => { x0 = e.target.closest("button, a, audio") ? null : e.clientX; y0 = e.clientY; });
  exp.addEventListener("pointercancel", () => { x0 = null; });
  exp.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) return dx < 0 ? siguiente() : anterior();
    if (Math.hypot(dx, dy) > 10) return;
    if (e.clientX < innerWidth * .3) anterior(); else siguiente();
  });
}

/* ---------- Inicio ---------- */
(async function iniciar() {
  cielo(); crearMeses(); conectar();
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
