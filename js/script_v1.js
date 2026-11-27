/* =========================================================
   Voces del Santuario — interacción
   Cuatro historias, una por ala. Al elegir una, su ala se
   abre en grande y aparece la información (estilo ficha).
   ========================================================= */

/* Medidas de la imagen de la mariposa (en unidades de 1400 × 727) */
const IMG_W = 1400;
const IMG_H = 727;

/* ---------------------------------------------------------
   HISTORIAS
   ala    = zona de la imagen que se ve en grande [x, y, ancho, alto]
   c1, c2 = colores de fondo y de acento
   --------------------------------------------------------- */
const HISTORIAS = [
  {
    id: "ul", num: "01", lado: "izq",
    titulo: "Homero Gómez González",
    eyebrow: "El guardián de las monarcas",
    resumen: "Defendió el santuario El Rosario hasta el último día.",
    desc: "Dedicó su vida a defender el santuario El Rosario, en Michoacán, y logró frenar la tala en zonas boscosas a pesar de las amenazas que recibió para detenerse.",
    cifra: "16 días", cifraCap: "entre la última vez que fue visto y el hallazgo de su cuerpo",
    datos: [
      { t: "Ingeniero agrónomo por la Universidad Autónoma Chapingo.", img: "img/1.jpg", cap: "Universidad Autónoma Chapingo" },
      { t: "Protegía el santuario El Rosario, en Michoacán.", img: "img/13.jpg", cap: "Santuario El Rosario, Michoacán" },
      { t: "<b>13 de enero de 2020.</b> Es visto por última vez en una celebración en El Soldado.", img: "img/homero.jpg", cap: "Homero Gómez González" },
      { t: "Su esposa recibe una llamada de extorsión: le piden <b>$50,000</b> para la mañana siguiente.", img: "img/15.jpg", cap: "Llamada de extorsión" },
      { t: "<b>29 de enero de 2020.</b> Tras días de búsqueda con la comunidad, encuentran su cuerpo en un depósito de agua agrícola.", img: "img/6.jpg", cap: "29 de enero de 2020" },
      { t: "Lo despiden en el santuario. El expediente sigue abierto y nunca fue archivado.", img: "img/2.jpg", cap: "Su despedida" },
      { t: "<b>No es un caso aislado:</b> Raúl Hernández, guía del santuario, fue hallado sin vida tres días después.", img: "img/7.jpg", cap: "Raúl Hernández" }
    ],
    ala: [20, 85, 650, 375],
    c1: "#2E1206", c2: "#E8732F", esq: "30% 32%"
  },
  {
    id: "ur", num: "02", lado: "der",
    titulo: "Homero Gómez Jr.",
    eyebrow: "La misión continúa",
    resumen: "Su hijo sigue protegiendo el bosque, a pesar del miedo.",
    desc: "A pesar de lo que le pasó a su padre y de conocer los riesgos, sigue con la misión de proteger el bosque y las mariposas.",
    cifra: "1 voz", cifraCap: "que habla a pesar del miedo y mantiene viva la historia de su padre",
    datos: [
      { t: "Desde niño, su padre lo llevaba al santuario y le mostraba las mariposas; así se volvieron parte de su vida.", img: "img/16.jpg", cap: "La colonia de monarcas en el santuario" },
      { t: "Hoy sigue protegiendo el bosque y se ha vuelto una figura pública: sus múltiples entrevistas hicieron revivir la investigación.", img: "img/17.jpg", cap: "Homero Gómez Jr." },
      { t: "La mayoría de las entrevistas del documental son de él.", img: "img/20.jpg", cap: "El guardián de las monarcas, Netflix" }
    ],
    ala: [730, 110, 665, 395],
    c1: "#082A1F", c2: "#2FA57A", esq: "70% 32%"
  },
  {
    id: "ll", num: "03", lado: "izq",
    titulo: "Lo que amenaza al bosque",
    eyebrow: "Tres factores principales",
    resumen: "Crimen organizado, mineras y gobierno frente al santuario.",
    desc: "Tres factores ponen en riesgo el bosque y a quienes lo defienden. México es uno de los países más peligrosos para los ambientalistas.",
    cifra: "$20,000", cifraCap: "vale un árbol talado ilegalmente en el mercado negro",
    datos: [
      { t: "<b>Narcotráfico y crimen organizado</b> en la región.", img: "img/4.jpg", cap: "Crimen organizado" },
      { t: "Ligados al <b>comercio del aguacate</b>, que se extiende sobre el bosque.", img: "img/18.jpg", cap: "Plantaciones de aguacate" },
      { t: "<b>Empresas mineras:</b> entre 1997 y 2007 se otorgaron concesiones dentro de la Reserva de la Biosfera Mariposa Monarca, y en Angangueo se busca reabrir una mina dentro de la reserva.", img: "img/8.jpg", cap: "Empresas mineras" },
      { t: "<b>Gobierno:</b> señalado como uno de los tres factores principales.", img: "img/9.jpg", cap: "Silvano Aureoles Conejo, ex gobernador de Michoacán", alto: true },
      { t: "<b>Tala ilegal:</b> en Cerro Pelón, los guardabosques pueden reportarla, pero no sancionarla.", img: "img/3.jpg", cap: "Tala ilegal" },
      { t: "Los pesticidas y las plantas genéticamente modificadas son un peligro para las monarcas.", img: "img/22.jpg", cap: "Pesticidas y monarcas" },
    ],
    aparte: {
      eyebrow: "No es un caso aislado",
      titulo: "Isidro Baldenegro López",
      texto: [
        "Líder indígena tarahumara que defendió los bosques de la Sierra Tarahumara frente a la tala ilegal y la explotación de recursos forestales, y protegía los derechos territoriales indígenas de la violencia y las amenazas.",
        "En 2005 recibió el Premio Goldman por su defensa del bosque. El 15 de enero de 2017, tras recibir amenazas, fue asesinado en Coloradas de la Virgen, Chihuahua. Su padre, Julio Baldenegro, también fue asesinado en 1986 por defender los bosques de su comunidad."
      ],
      fotos: [
        { img: "img/10.jpg", cap: "Isidro Baldenegro López" },
        { img: "img/11.jpg", cap: "Sierra Tarahumara" }
      ]
    },
    ala: [330, 265, 345, 445],
    c1: "#24070C", c2: "#C0303C", esq: "30% 68%"
  },
  {
    id: "lr", num: "04", lado: "der",
    titulo: "Lo que florece después",
    eyebrow: "Sus luchas no serán olvidadas",
    resumen: "Un documental, algodoncillo en las casas y más monarcas.",
    desc: "Mientras más se cuentan estas historias, más se difunde el mensaje de que sus luchas no son en vano y no serán olvidadas.",
    cifra: "2024", cifraCap: "año en que se estrena «El guardián de las monarcas» en Netflix",
    datos: [
      { t: "<b>9 de mayo de 2024.</b> Estreno del documental sobre la vida y la lucha de Homero.", img: "img/20.jpg", cap: "Tráiler oficial" },
      { t: "Lo escribe y dirige <b>Emiliano Ruprah</b>.", img: "img/5.jpg", cap: "Emiliano Ruprah" },
      { t: "A partir del documental, muchas personas plantan <b>algodoncillo</b> en sus casas y jardines.", img: "img/12.jpg", cap: "Algodoncillo" },
      { t: "Así nacen <b>más monarcas</b>.", img: "img/21.jpg", cap: "Nacimiento de una monarca" },
      { t: "Que luego vuelan hacia <b>Michoacán</b>.", img: "img/24.jpg", cap: "Rumbo a Michoacán" }
    ],
    conclusion: "No son solo números: son personas con historias grandes, profundas y difíciles detrás.",
    ala: [705, 265, 355, 445],
    c1: "#231C05", c2: "#D2A83A", esq: "70% 68%"
  }
];

/* ---------- Referencias ---------- */
const escenario = document.querySelector(".escenario");
const contCuadrantes = document.querySelector(".cuadrantes");
const zoom = document.querySelector(".zoom");
const detalle = document.querySelector(".detalle");
const detAla = detalle.querySelector(".det-ala");
const detImagen = detalle.querySelector(".det-imagen");
const visor = detalle.querySelector(".visor");
const contenido = detalle.querySelector(".det-contenido");
let actual = -1;
let ocupado = false;

/* ---------- Ninguna palabra sola en el último renglón ---------- */
function sinViuda(html) {
  return html.replace(/ ([^ <>]+(?:<\/[a-z]+>)?[.,;:!?»]*)\s*$/i, "&nbsp;$1");
}

/* Ajusta el ancho de un texto para que quede en N renglones exactos */
function renglones(el, n, maxAncho) {
  const alto = parseFloat(getComputedStyle(el).lineHeight);
  let ancho = 180;
  el.style.maxWidth = ancho + "px";
  while (Math.round(el.offsetHeight / alto) > n && ancho < maxAncho) {
    ancho += 6;
    el.style.maxWidth = ancho + "px";
  }
}

/* ---------- Cuadrantes (solo texto) ---------- */
HISTORIAS.forEach(h => {
  const q = document.createElement("div");
  q.className = "cuadrante";
  q.dataset.id = h.id;
  q.style.setProperty("--c2", h.c2);
  q.style.setProperty("--esq", h.esq);
  q.innerHTML = `
    <h2>${sinViuda(h.titulo)}</h2>
    <p class="res">${sinViuda(h.resumen)}</p>`;
  contCuadrantes.appendChild(q);
});

/* ---------- Alas que se pueden tocar: zona + punto de color ---------- */
const ZONAS = {
  ul: { punto: [455, 300], forma: "15,165 120,110 250,90 400,100 560,140 655,190 660,250 600,290 470,345 340,420 290,450 200,430 90,330 30,250" },
  ur: { punto: [945, 320], forma: "740,190 860,150 1000,125 1150,120 1330,150 1390,215 1360,300 1280,420 1170,480 1100,495 980,430 870,360 790,300 735,250" },
  ll: { punto: [545, 515], forma: "340,470 410,400 470,350 560,295 660,270 668,600 650,660 560,700 430,690 350,610 335,520" },
  lr: { punto: [855, 515], forma: "720,270 800,280 880,330 960,380 1040,450 1055,530 1040,620 960,690 820,700 730,660 712,600" }
};
const capaZonas = document.querySelector(".mariposa-wrap .zonas");
const capaPuntos = document.querySelector(".mariposa-wrap .puntos");

HISTORIAS.forEach((h, i) => {
  const z = ZONAS[h.id];
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  poly.setAttribute("points", z.forma);
  poly.setAttribute("class", "zona");
  capaZonas.appendChild(poly);

  const p = document.createElement("button");
  p.type = "button";
  p.className = "punto-ala";
  p.dataset.id = h.id;
  p.style.left = (z.punto[0] / IMG_W * 100) + "%";
  p.style.top = (z.punto[1] / IMG_H * 100) + "%";
  p.style.setProperty("--c2", h.c2);
  p.style.animationDelay = (i * 0.45) + "s";
  p.setAttribute("aria-label", `Descubrir más: ${h.titulo}`);
  capaPuntos.appendChild(p);

  [poly, p].forEach(el => el.addEventListener("click", () => abrir(i)));
  poly.addEventListener("mouseenter", () => pedirHover(h.id));
  poly.addEventListener("mouseleave", () => pedirHover(null));
  p.addEventListener("focus", () => pedirHover(h.id));
  p.addEventListener("blur", () => pedirHover(null));
  p.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(i); } });
  p.style.pointerEvents = "none";
});

/* ---------- Acercamiento al pasar el cursor ---------- */
const mariposa = document.querySelector(".mariposa");
const wrapM = document.querySelector(".mariposa-wrap");
let hoverActual = null;
let temporizador = null;

/* La espera evita saltos cuando el cursor pasa de un ala a otra o sale un instante */
function pedirHover(id) {
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aplicarHover(id), id ? 60 : 260);
}

function aplicarHover(id) {
  if (ocupado || id === hoverActual) return;
  hoverActual = id;
  capaPuntos.querySelectorAll(".punto-ala").forEach(p => p.classList.toggle("activo", p.dataset.id === id));
  if (!id) {
    delete escenario.dataset.hover;
    mariposa.style.transform = "";
    return;
  }
  escenario.dataset.hover = id;
  const h = HISTORIAS.find(x => x.id === id);
  const [x, y, w, hh] = h.ala;
  const W = wrapM.clientWidth, H = wrapM.clientHeight;
  const k = W / IMG_W;
  const S = Math.min(1.55, (W * 0.8) / (w * k), (H * 0.95) / (hh * k));
  /* lleva el centro del ala al centro de la mariposa y la amplía */
  const cx = (x + w / 2) * k, cy = (y + hh / 2) * k;
  const dx = W / 2 - S * cx, dy = H / 2 - S * cy;
  mariposa.style.transform = `translate(${dx}px, ${dy}px) scale(${S})`;
}

escenario.addEventListener("mouseleave", () => pedirHover(null));

function ajustarTextos() {
  document.querySelectorAll(".cuadrante .res").forEach(p => renglones(p, 2, 460));
}

/* ---------- Ala en grande (posición final del zoom) ---------- */
function medidasAla(h) {
  const Wc = detImagen.clientWidth;
  const Hc = detImagen.clientHeight;
  const [x, y, w, hh] = h.ala;
  const s = Math.max(Hc / hh * 0.62, Wc / w * 0.9);
  const posY = Hc / 2 - (y + hh / 2) * s;
  const posX = h.lado === "izq" ? Wc - (x + w) * s + 30 : -x * s - 30;
  return { s, posX, posY };
}

function colocarAla(h) {
  const m = medidasAla(h);
  detAla.style.backgroundSize = `${IMG_W * m.s}px ${IMG_H * m.s}px`;
  detAla.style.backgroundPosition = `${m.posX}px ${m.posY}px`;
  return m;
}

function pintar(i) {
  const h = HISTORIAS[i];
  detalle.dataset.lado = h.lado;
  detalle.style.setProperty("--c1", h.c1);
  detalle.style.setProperty("--c2", h.c2);
  detalle.style.setProperty("--esq-det", h.lado === "izq" ? "15% 50%" : "85% 50%");
  detalle.querySelector(".det-eyebrow").textContent = `${h.num} · ${h.eyebrow}`;
  detalle.querySelector(".det-titulo").innerHTML = sinViuda(h.titulo);
  detalle.querySelector(".det-desc").innerHTML = sinViuda(h.desc);
  detalle.querySelector(".cifra").textContent = h.cifra;
  detalle.querySelector(".cifra-cap").innerHTML = sinViuda(h.cifraCap);
  detalle.querySelector(".det-recorrido").innerHTML = h.datos.map(d => d.img
    ? `<li${d.alto ? ' class="alto"' : ""}><span class="nodo"><button class="foto" type="button" data-src="${d.img}" data-cap="${d.cap}" aria-label="Ver foto: ${d.cap}"><img src="${d.img}" alt="${d.cap}"></button></span><span>${sinViuda(d.t)}</span></li>`
    : `<li class="sin-foto"><span class="nodo"><span class="punto-nodo"></span></span><span>${sinViuda(d.t)}</span></li>`).join("");
  const extra = detalle.querySelector(".det-extra");
  let html = "";
  if (h.aparte) {
    const a = h.aparte;
    html += `<section class="det-aparte revela">
      <p class="det-eyebrow">${a.eyebrow}</p>
      <h3>${sinViuda(a.titulo)}</h3>
      <div class="aparte-fotos">${a.fotos.map(f => `<button class="foto" type="button" data-src="${f.img}" data-cap="${f.cap}" aria-label="Ver foto: ${f.cap}"><img src="${f.img}" alt="${f.cap}"></button>`).join("")}</div>
      ${a.texto.map(p => `<p>${sinViuda(p)}</p>`).join("")}
    </section>`;
  }
  if (h.conclusion) {
    html += `<blockquote class="det-conclusion revela">${sinViuda(h.conclusion)}</blockquote>`;
  }
  extra.innerHTML = html;
  contenido.scrollTop = 0;
  detalle.querySelector(".cifra-cap").style.maxWidth = "";
  requestAnimationFrame(() => { renglones(detalle.querySelector(".cifra-cap"), 2, 420); medirLinea(); revelar(); });
  return colocarAla(h);
}

/* ---------- Recorrido: línea que une las imágenes ---------- */
function medirLinea() {
  const lista = detalle.querySelector(".det-recorrido");
  const nodos = lista.querySelectorAll(".nodo");
  if (nodos.length < 2) { lista.style.setProperty("--l-alto", "0px"); return; }
  const base = lista.getBoundingClientRect().top;
  const centro = n => { const r = n.getBoundingClientRect(); return r.top + r.height / 2 - base; };
  const top = centro(nodos[0]);
  const fin = centro(nodos[nodos.length - 1]);
  lista.style.setProperty("--l-top", top + "px");
  lista.style.setProperty("--l-alto", (fin - top) + "px");
}

/* Muestra cada dato al llegar a él y dibuja la línea según el avance */
function revelar() {
  const lista = detalle.querySelector(".det-recorrido");
  const caja = contenido.getBoundingClientRect();
  const limite = caja.bottom - 70;
  detalle.querySelectorAll(".det-recorrido li, .revela").forEach(li => {
    if (li.getBoundingClientRect().top < limite) li.classList.add("visible");
  });
  const r = lista.getBoundingClientRect();
  const alto = parseFloat(getComputedStyle(lista).getPropertyValue("--l-alto")) || 1;
  const top = parseFloat(getComputedStyle(lista).getPropertyValue("--l-top")) || 0;
  const avance = (limite - (r.top + top)) / alto;
  lista.style.setProperty("--progreso", Math.max(0, Math.min(1, avance)).toFixed(3));
}
contenido.addEventListener("scroll", revelar, { passive: true });

/* La rueda del mouse mueve la información aunque el cursor esté sobre el ala */
detalle.addEventListener("wheel", e => {
  if (contenido.contains(e.target) || !visor.hidden) return;
  contenido.scrollTop += e.deltaY;
}, { passive: true });

/* ---------- Zoom al ala de la mariposa ---------- */
function zoomAla(i, animar = true) {
  const m = pintar(i);                         /* dónde quedará el ala en grande */
  const caja = detImagen.getBoundingClientRect();
  zoom.style.transition = "none";
  zoom.style.transform = "none";
  const r = zoom.getBoundingClientRect();     /* mariposa en su lugar normal */
  const k = r.width / IMG_W;
  const S = m.s / k;
  const dx = caja.left + m.posX - r.left;
  const dy = caja.top + m.posY - r.top;
  if (animar) {
    /* vuelve al punto de partida actual y luego anima */
    zoom.style.transform = zoom.dataset.actual || "none";
    void zoom.offsetWidth;
    zoom.style.transition = "";
  }
  const t = `translate(${dx}px, ${dy}px) scale(${S})`;
  zoom.style.transform = t;
  zoom.dataset.actual = t;
  if (!animar) { void zoom.offsetWidth; zoom.style.transition = ""; }
}

function abrir(i) {
  if (ocupado) return;
  ocupado = true;
  actual = i;
  clearTimeout(temporizador);
  hoverActual = null;
  delete escenario.dataset.hover;
  mariposa.style.transform = "";
  capaPuntos.querySelectorAll(".activo").forEach(p => p.classList.remove("activo"));
  escenario.classList.add("enfocando");
  document.body.classList.add("enfocando");
  zoomAla(i);
  /* Cuando la mariposa termina de acercarse, aparece la información */
  setTimeout(() => {
    detalle.classList.add("abierto");
    detalle.setAttribute("aria-hidden", "false");
    document.body.classList.add("abierto");
    detalle.querySelector(".cerrar").focus({ preventScroll: true });
    medirLinea(); revelar();
    ocupado = false;
  }, 1150);
}

function cerrar() {
  if (actual < 0 || ocupado) return;
  ocupado = true;
  const anterior = actual;
  /* La mariposa se coloca, sin animar, sobre el ala de la historia que se está viendo */
  zoomAla(anterior, false);
  detalle.classList.remove("abierto");
  detalle.setAttribute("aria-hidden", "true");
  document.body.classList.remove("abierto");
  visor.hidden = true;
  setTimeout(() => {
    zoom.style.transform = "none";
    zoom.dataset.actual = "none";
    actual = -1;
    setTimeout(() => {
      /* los textos regresan cuando la mariposa ya volvió a su lugar */
      escenario.classList.remove("enfocando");
      document.body.classList.remove("enfocando");
      ocupado = false;
      const b = capaPuntos.querySelector(`[data-id="${HISTORIAS[anterior].id}"]`);
      if (b) b.focus({ preventScroll: true });
    }, 1150);
  }, 300);
}

/* Cambiar de historia sin cerrar */
function mover(paso) {
  if (ocupado) return;
  const sig = (actual + paso + HISTORIAS.length) % HISTORIAS.length;
  const partes = detalle.querySelectorAll(".det-contenido > *, .det-ala");
  partes.forEach(el => { el.style.transition = "opacity .3s ease"; el.style.opacity = 0; });
  setTimeout(() => {
    actual = sig;
    pintar(sig);
    partes.forEach(el => { el.style.opacity = ""; });
    setTimeout(() => partes.forEach(el => el.style.transition = ""), 400);
  }, 320);
}

/* Fotos ampliadas: galería con todas las fotos de la sección */
let galeria = [];
let fotoActual = 0;

function mostrarFoto(n) {
  fotoActual = (n + galeria.length) % galeria.length;
  const f = galeria[fotoActual];
  const img = visor.querySelector("img");
  img.classList.add("cambiando");
  setTimeout(() => {
    img.src = f.dataset.src;
    img.alt = f.dataset.cap;
    visor.querySelector(".visor-cap").textContent = f.dataset.cap;
    visor.querySelector(".visor-num").textContent = `${fotoActual + 1} / ${galeria.length}`;
    img.onload = () => img.classList.remove("cambiando");
    if (img.complete) img.classList.remove("cambiando");
  }, 150);
}

contenido.addEventListener("click", e => {
  const b = e.target.closest(".foto");
  if (!b) return;
  galeria = [...contenido.querySelectorAll(".foto")];
  visor.hidden = false;
  mostrarFoto(galeria.indexOf(b));
  visor.querySelector(".visor-next").focus({ preventScroll: true });
});
visor.querySelector(".visor-prev").addEventListener("click", e => { e.stopPropagation(); mostrarFoto(fotoActual - 1); });
visor.querySelector(".visor-next").addEventListener("click", e => { e.stopPropagation(); mostrarFoto(fotoActual + 1); });
visor.querySelector(".visor-cerrar").addEventListener("click", () => { visor.hidden = true; });
visor.addEventListener("click", e => { if (e.target === visor) visor.hidden = true; });

detalle.querySelector(".cerrar").addEventListener("click", cerrar);
detalle.querySelector(".prev").addEventListener("click", () => mover(-1));
detalle.querySelector(".next").addEventListener("click", () => mover(1));

document.addEventListener("keydown", e => {
  if (actual < 0) return;
  if (!visor.hidden) {
    if (e.key === "Escape") visor.hidden = true;
    if (e.key === "ArrowRight") mostrarFoto(fotoActual + 1);
    if (e.key === "ArrowLeft") mostrarFoto(fotoActual - 1);
    return;
  }
  if (e.key === "Escape") cerrar();
  if (e.key === "ArrowRight") mover(1);
  if (e.key === "ArrowLeft") mover(-1);
  if (e.key === "ArrowDown") { e.preventDefault(); contenido.scrollBy({ top: 140, behavior: "smooth" }); }
  if (e.key === "ArrowUp") { e.preventDefault(); contenido.scrollBy({ top: -140, behavior: "smooth" }); }
});

/* ---------- Descripción principal en 3 líneas exactas ---------- */
function tresLineas() {
  const lead = document.querySelector(".lead");
  const disponible = window.innerWidth - 80;
  const alto = parseFloat(getComputedStyle(lead).lineHeight);
  let ancho = Math.min(760, disponible);
  lead.style.maxWidth = ancho + "px";
  while (Math.round(lead.offsetHeight / alto) > 3 && ancho < disponible) {
    ancho += 10;
    lead.style.maxWidth = ancho + "px";
  }
}

document.querySelector(".lead").innerHTML = sinViuda(document.querySelector(".lead").innerHTML.trim());

/* El título ocupa el mismo ancho que la descripción, en una sola línea */
function tituloAlAncho() {
  const h1 = document.querySelector(".intro h1");
  const lead = document.querySelector(".lead");
  h1.style.fontSize = "54px";
  /* ancho real del primer renglón de la descripción (termina en "hábitat") */
  const rango = document.createRange();
  rango.selectNodeContents(lead);
  const rects = [...rango.getClientRects()];
  const caja = lead.getBoundingClientRect();
  const primerTop = Math.min(...rects.map(r => r.top));
  const finPrimera = Math.max(...rects.filter(r => Math.abs(r.top - primerTop) < 4).map(r => r.right));
  const objetivo = finPrimera - caja.left;
  /* ancho real de las letras del título, sin márgenes laterales de la fuente */
  const rangoT = document.createRange();
  rangoT.selectNodeContents(h1);
  const t = rangoT.getBoundingClientRect();
  const actual = t.right - caja.left;
  if (actual > 0 && objetivo > 0) h1.style.fontSize = (54 * objetivo / actual).toFixed(2) + "px";
}

function ajustarTodo() {
  tresLineas();
  tituloAlAncho();
  ajustarTextos();
  if (actual >= 0) { colocarAla(HISTORIAS[actual]); medirLinea(); revelar(); }
}
window.addEventListener("resize", ajustarTodo);
ajustarTodo();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarTodo);

/* =========================================================
   Partículas: polen / estrellas que flotan muy tenues
   ========================================================= */
(function polen() {
  const canvas = document.getElementById("polen");
  const ctx = canvas.getContext("2d");
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, particulas = [];

  function crear(n) {
    particulas = Array.from({ length: n }, () => {
      const grande = Math.random() < 0.15;
      return {
        x: Math.random() * W, y: Math.random() * H,
        r: grande ? 2.5 + Math.random() * 3.5 : 0.6 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.05 - Math.random() * 0.18,
        fase: Math.random() * Math.PI * 2,
        vel: 0.004 + Math.random() * 0.01,
        alfa: grande ? 0.06 + Math.random() * 0.08 : 0.15 + Math.random() * 0.35,
        tono: Math.random() < 0.7 ? "255, 236, 190" : "255, 255, 245"
      };
    });
  }

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    crear(Math.round((W * H) / 16000));
  }

  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particulas) {
      p.fase += p.vel;
      p.x += p.vx + Math.sin(p.fase) * 0.15;
      p.y += p.vy + Math.cos(p.fase * 0.7) * 0.05;
      if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      if (p.x < -10) p.x = W + 10;
      if (p.x > W + 10) p.x = -10;
      const brillo = p.alfa * (0.6 + 0.4 * Math.sin(p.fase * 2));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.5);
      g.addColorStop(0, `rgba(${p.tono}, ${brillo})`);
      g.addColorStop(1, `rgba(${p.tono}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!quieto) requestAnimationFrame(dibujar);
  }

  window.addEventListener("resize", medir);
  medir();
  dibujar();
})();
