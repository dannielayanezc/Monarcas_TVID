/* =========================================================
   Voces del Santuario — interacción (versión 2: tablero)
   Cuatro historias, una por ala. Al elegir una, la cámara
   entra a la mariposa y recorre un tablero de investigación
   unido por líneas de luz.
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

/* ---------- Referencias de la portada ---------- */
const escenario = document.querySelector(".escenario");
const contCuadrantes = document.querySelector(".cuadrantes");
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
  /* hay que dejar el cursor un momento sobre el ala para que se acerque */
  temporizador = setTimeout(() => aplicarHover(id), id ? 320 : 520);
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

/* =========================================================
   TABLERO DE INVESTIGACIÓN DENTRO DE LA MARIPOSA
   El "mundo" es la mariposa en tamaño gigante (5600 × 2900).
   Cada sección vive sobre su ala; sus datos se unen con
   líneas de luz, como el tablero analógico.
   ========================================================= */
const MUNDO_W = 5600;
const MUNDO_H = 2900;
const ALTO_TOTAL = 4400;   /* el contenido puede bajar más allá de la mariposa */

/* Posición de cada sección dentro de la mariposa gigante */
const REGION = {
  ul: { x: 300,  y: 100 },
  ur: { x: 3800, y: 100 },
  ll: { x: 1150, y: 1950 },
  lr: { x: 2950, y: 1950 }
};
const REGION_W = 1500;
const ARRIBA = 84;      /* espacio para la barra superior */

/* ---------------------------------------------------------
   NODOS de cada sección
   tipo: titulo · foto · nota · cifra · aparte · puerta
   x, y, w = posición y ancho dentro de su sección
   --------------------------------------------------------- */
const NODOS = {
  ul: [
    { id: "titulo", tipo: "titulo", x: 40, y: 40, w: 460 },
    { id: "ocampo", tipo: "nota", x: 560, y: 40, w: 280,
      t: "<b>Originario de Ocampo, Michoacán</b>, creció cerca de los bosques que después defendería." },
    { id: "chap", tipo: "foto", x: 880, y: 40, w: 280, img: "img/1.jpg", cap: "Universidad Autónoma Chapingo",
      t: "Ingeniero agrónomo por la <b>Universidad Autónoma Chapingo</b>." },
    { id: "ros", tipo: "foto", x: 1200, y: 40, w: 280, img: "img/13.jpg", cap: "Santuario El Rosario, Michoacán",
      t: "Fue <b>administrador y promotor del santuario El Rosario</b>, refugio invernal de la mariposa monarca." },
    { id: "homero", tipo: "foto", x: 40, y: 470, w: 420, alto: 280, img: "img/homero.jpg", cap: "Homero Gómez González",
      t: "Fue conocido como <b>«el guardián de las monarcas»</b> por su trabajo de conservación." },
    { id: "refo", tipo: "nota", x: 560, y: 470, w: 280,
      t: "Impulsó <b>campañas de reforestación y brigadas de guardabosques</b> para proteger el bosque." },
    { id: "tala", tipo: "nota", x: 880, y: 470, w: 280,
      t: "Se enfrentó a la <b>tala ilegal</b>, que amenazaba el hábitat de las monarcas, y logró frenarla en distintas zonas boscosas." },
    { id: "turismo", tipo: "nota", x: 1200, y: 470, w: 280,
      t: "Promovió el <b>turismo como una alternativa económica</b> para conservar el bosque y apoyar a su comunidad." },
    { id: "d13", tipo: "nota", x: 40, y: 960, w: 420, fecha: "13 de enero de 2020",
      t: "Es visto por última vez en una celebración en El Soldado." },
    { id: "ext", tipo: "foto", x: 560, y: 960, w: 280, img: "img/15.jpg", cap: "Llamada de extorsión",
      t: "Su esposa recibe una llamada de extorsión: le piden <b>$50,000</b> para la mañana siguiente." },
    { id: "dias", tipo: "cifra", x: 880, y: 1060, w: 280 },
    { id: "d29", tipo: "foto", x: 1200, y: 960, w: 280, img: "img/6.jpg", cap: "29 de enero de 2020",
      t: "<b>29 de enero de 2020.</b> Tras días de búsqueda con la comunidad, encuentran su cuerpo en un depósito de agua agrícola." },
    { id: "desp", tipo: "foto", x: 880, y: 1400, w: 280, img: "img/2.jpg", cap: "Su despedida",
      t: "Lo despiden en el santuario. La Fiscalía concluyó que su muerte fue <b>accidental</b>; el expediente sigue abierto." },
    { id: "raul", tipo: "foto", x: 560, y: 1400, w: 280, img: "img/7.jpg", cap: "Raúl Hernández",
      t: "<b>No es un caso aislado:</b> Raúl Hernández, guía del santuario, fue hallado sin vida tres días después." }
  ],
  ur: [
    { id: "titulo", tipo: "titulo", x: 40, y: 40, w: 460 },
    { id: "infancia", tipo: "foto", x: 40, y: 470, w: 420, alto: 280, img: "img/16.jpg", cap: "La colonia en el santuario",
      t: "Desde niño, su padre lo llevaba al santuario y le mostraba las mariposas; así se volvieron parte de su vida." },
    { id: "jr", tipo: "foto", x: 560, y: 40, w: 280, img: "img/17.jpg", cap: "Homero Gómez Jr.",
      t: "Hoy sigue protegiendo el bosque y se ha vuelto una figura pública: sus entrevistas reavivaron la investigación." },
    { id: "congreso", tipo: "nota", x: 880, y: 40, w: 280,
      t: "Desde el <b>Congreso de Michoacán</b> exigió justicia para su padre y pidió reabrir la carpeta de investigación." },
    { id: "rechazo", tipo: "nota", x: 1200, y: 40, w: 280,
      t: "Rechaza la versión oficial de la Fiscalía michoacana, que concluyó que la muerte de su padre fue <b>accidental</b>." },
    { id: "conj", tipo: "nota", x: 560, y: 470, w: 280,
      t: "Señala que, en algunos casos, el <b>gobierno y la delincuencia organizada</b> pudieran actuar de manera conjunta." },
    { id: "fiscal", tipo: "nota", x: 880, y: 470, w: 280,
      t: "Considera que durante la gestión del fiscal <b>Adrián López Solís</b> no hubo interés en profundizar: el expediente quedó sin avances." },
    { id: "silv", tipo: "nota", x: 1200, y: 470, w: 280,
      t: "Pidió citar a declarar al exgobernador <b>Silvano Aureoles Conejo</b>, hoy prófugo de la justicia por delitos relacionados con lavado de dinero, malversación de recursos y presuntos nexos con la delincuencia organizada." },
    { id: "doc", tipo: "foto", x: 470, y: 960, w: 560, alto: 299, pos: "center center", link: "https://www.youtube.com/watch?v=JbNpqCIFugU", img: "img/20.jpg", cap: "El guardián de las monarcas",
      t: "La mayoría de las entrevistas del documental son de él." }
  ],
  ll: [
    { id: "titulo", tipo: "titulo", x: 40, y: 40, w: 460 },
    { id: "factores", tipo: "nota", x: 40, y: 470, w: 420, grande: true,
      t: "<b>Tres factores principales</b><br>· Narcotráfico y crimen organizado → comercio del aguacate<br>· Empresas mineras<br>· Gobierno" },
    { id: "narco", tipo: "foto", x: 560, y: 40, w: 280, img: "img/4.jpg", cap: "Crimen organizado",
      t: "<b>Narcotráfico y crimen organizado</b> en la región." },
    { id: "agua", tipo: "foto", x: 880, y: 40, w: 280, img: "img/18.jpg", cap: "Plantaciones de aguacate",
      t: "Ligados al <b>comercio del aguacate</b>, que se extiende sobre el bosque." },
    { id: "min", tipo: "foto", x: 1200, y: 40, w: 280, img: "img/8.jpg", cap: "Empresas mineras",
      t: "<b>Empresas mineras:</b> entre 1997 y 2007 se otorgaron concesiones dentro de la Reserva de la Biosfera Mariposa Monarca." },
    { id: "gob", tipo: "foto", x: 560, y: 470, w: 280, alto: 250, pos: "center 15%", img: "img/9.jpg", cap: "Silvano Aureoles Conejo, gobernador de Michoacán (2015–2021)",
      t: "<b>Silvano Aureoles Conejo</b>, gobernador de Michoacán (2015–2021) cuando desapareció Homero Gómez. <b>Gobierno:</b> señalado como uno de los tres factores principales." },
    { id: "impun", tipo: "nota", x: 880, y: 470, w: 280, cifra: "90 %",
      t: "En 2021, la <b>Fiscalía General de Michoacán</b> alcanzó una impunidad del 90 %: 9 de cada 10 delitos carecen de una persona imputada." },
    { id: "tala", tipo: "foto", x: 1200, y: 470, w: 280, img: "img/3.jpg", cap: "Tala ilegal",
      t: "<b>Tala ilegal:</b> en Cerro Pelón, los guardabosques pueden reportarla, pero no sancionarla." },
    { id: "pest", tipo: "foto", x: 40, y: 1000, w: 420, alto: 220, img: "img/22.jpg", cap: "Pesticidas y monarcas",
      t: "Los <b>pesticidas</b> y las plantas genéticamente modificadas son un peligro para las monarcas." },
    { id: "isidro", tipo: "aparte", x: 880, y: 940, w: 600 }
  ],
  lr: [
    { id: "titulo", tipo: "titulo", x: 40, y: 40, w: 460 },
    { id: "emi", tipo: "foto", x: 560, y: 40, w: 280, img: "img/5.jpg", cap: "Emiliano Ruprah de Fina",
      t: "Dirigido por <b>Emiliano Ruprah de Fina</b>, reconstruye la vida y la desaparición de Homero." },
    { id: "testim", tipo: "nota", x: 880, y: 40, w: 280,
      t: "Reúne <b>testimonios de quienes lo conocieron y participaron en la investigación</b>." },
    { id: "intereses", tipo: "nota", x: 1200, y: 40, w: 280,
      t: "Explora los <b>intereses que amenazan al bosque y a quienes lo protegen</b>." },
    { id: "trailer", tipo: "foto", x: 40, y: 470, w: 420, alto: 221, pos: "center center", link: "https://www.youtube.com/watch?v=JbNpqCIFugU", img: "img/20.jpg", cap: "Tráiler oficial",
      t: "<b>9 de mayo de 2024.</b> Se estrena en Netflix <b>«El guardián de las monarcas»</b>." },
    { id: "negl", tipo: "nota", x: 560, y: 470, w: 280,
      t: "El documental exhibe las <b>negligencias de las autoridades</b>." },
    { id: "m13", tipo: "nota", x: 880, y: 470, w: 280, fecha: "13 de mayo de 2024",
      t: "El gobernador <b>Alfredo Ramírez Bedolla</b> pide reabrir la investigación y esclarecer su muerte." },
    { id: "m22", tipo: "nota", x: 1200, y: 470, w: 280, fecha: "22 de mayo de 2024",
      t: "La Fiscalía aclara que la investigación <b>nunca se había cerrado ni archivado</b>." },
    { id: "react", tipo: "nota", x: 1200, y: 770, w: 280,
      t: "La Fiscalía informa que ordenó <b>reactivar las investigaciones y revisar la información del documental</b>." },
    { id: "algo", tipo: "foto", x: 300, y: 1080, w: 280, img: "img/12.jpg", cap: "Algodoncillo",
      t: "A partir del documental, muchas personas plantan <b>algodoncillo</b> en sus casas y jardines." },
    { id: "nacen", tipo: "foto", x: 620, y: 1080, w: 280, img: "img/21.jpg", cap: "Nacimiento de una monarca",
      t: "Así nacen <b>más monarcas</b>." },
    { id: "mich", tipo: "foto", x: 940, y: 1080, w: 280, img: "img/24.jpg", cap: "Rumbo a Michoacán",
      t: "Que luego vuelan hacia <b>Michoacán</b>." },
    { id: "concl", tipo: "conclusion", x: 300, y: 1500, w: 920,
      t: "No son solo números: son personas con historias grandes, profundas y difíciles detrás." }
  ]
};

/* Caso aparte de Isidro Baldenegro (fuera de la línea de las monarcas) */
const ISIDRO = {
  eyebrow: "No es un caso aislado",
  titulo: "Isidro Baldenegro López",
  fotos: [ { img: "img/10.jpg", cap: "Isidro Baldenegro López" }, { img: "img/11.jpg", cap: "Sierra Tarahumara" } ],
  texto: "Líder indígena tarahumara que defendió los bosques de la Sierra Tarahumara frente a la tala ilegal y protegía los derechos territoriales indígenas. En 2005 recibió el Premio Goldman. El 15 de enero de 2017, tras recibir amenazas, fue asesinado en Coloradas de la Virgen, Chihuahua. Su padre, Julio Baldenegro, también fue asesinado en 1986 por defender los bosques de su comunidad."
};

/* Conexiones dentro de cada sección */
const HILOS = {
  ul: [["homero","ocampo"],["ocampo","chap"],["chap","ros"],["homero","refo"],["refo","tala"],["tala","turismo"],["ros","turismo"],["tala","d13"],["d13","ext"],["ext","dias"],["dias","d29"],["d29","desp"],["desp","raul"]],
  ur: [["infancia","jr"],["jr","congreso"],["congreso","rechazo"],["congreso","fiscal"],["fiscal","silv"],["jr","conj"],["silv","doc"]],
  ll: [["factores","narco"],["narco","agua"],["agua","tala"],["factores","min"],["factores","gob"],["gob","impun"],["factores","pest"],["tala","isidro"]],
  lr: [["trailer","emi"],["emi","testim"],["testim","intereses"],["trailer","negl"],["negl","m13"],["m13","m22"],["m22","react"],["trailer","algo"],["algo","nacen"],["nacen","mich"],["mich","concl"]]
};

/* Conexiones entre secciones: por aquí se viaja de una a otra */
const PUENTES = [
  { de: "ul:desp", a: "ur:titulo", viaje: true },
  { de: "ur:conj", a: "ll:titulo", viaje: true },
  { de: "ll:impun", a: "lr:titulo", viaje: true },
  { de: "ul:raul", a: "ll:isidro" },
    { de: "ur:silv", a: "ll:gob" },
  { de: "ur:doc", a: "lr:trailer" }
];

const ORDEN = ["ul", "ur", "ll", "lr"];
const colorDe = id => HISTORIAS.find(h => h.id === id).c2;

/* ---------- Referencias ---------- */
const tablero = document.querySelector(".tablero");
const mundo = tablero.querySelector(".mundo");
const capaNodos = tablero.querySelector(".nodos");
const svgHilos = tablero.querySelector(".hilos");
const visor = tablero.querySelector(".visor");
const zoomLanding = document.querySelector(".zoom");
let seccion = null;          /* "ul", "ur", "ll", "lr" o "panorama" */
let cam = { x: 0, y: 0, s: 1 };
let enTablero = false;

/* ---------- Construir los nodos ---------- */
function htmlNodo(sec, n) {
  const h = HISTORIAS.find(x => x.id === sec);
  const foto = (img, cap, alto, pos) =>
    `<button class="foto" type="button" data-src="${img}" data-cap="${cap}" aria-label="Ver foto: ${cap}" style="height:${alto || 190}px"><img src="${img}" alt="${cap}" style="object-position:${pos || "center 30%"}"></button>`;
  switch (n.tipo) {
    case "titulo":
      return `<p class="n-eyebrow">${h.num} · ${h.eyebrow}</p>
        <h2>${sinViuda(h.titulo)}</h2>
        <p class="n-desc">${sinViuda(h.desc)}</p>
        ${NODOS[sec].some(x => x.tipo === "cifra") ? "" : `<div class="n-cifra"><strong>${h.cifra}</strong><span>${sinViuda(h.cifraCap)}</span></div>`}`;
    case "cifra":
      return `<div class="n-cifra"><strong>${h.cifra}</strong><span>${sinViuda(h.cifraCap)}</span></div>`;
    case "foto":
      if (n.link) {
        /* imagen que abre el tráiler en YouTube */
        return `<a class="video" href="${n.link}" target="_blank" rel="noopener" aria-label="Ver el tráiler en YouTube (se abre en otra pestaña)" style="height:${n.alto || 190}px">
          <img src="${n.img}" alt="${n.cap}" style="object-position:${n.pos || "center 30%"}">
          <span class="video-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span>
          <span class="video-txt">Ver tráiler en YouTube</span>
        </a><p>${sinViuda(n.t)}</p>`;
      }
      return `${foto(n.img, n.cap, n.alto, n.pos)}<p>${sinViuda(n.t)}</p>`;
    case "nota":
      return `${n.fecha ? `<strong class="n-fecha">${n.fecha}</strong>` : ""}${n.cifra ? `<strong class="n-fecha">${n.cifra}</strong>` : ""}<p>${sinViuda(n.t)}</p>`;
    case "conclusion":
      return `<p>${sinViuda(n.t)}</p>`;
    case "aparte":
      return `<p class="n-eyebrow">${ISIDRO.eyebrow}</p><h3>${ISIDRO.titulo}</h3>
        <div class="n-fotos">${ISIDRO.fotos.map(f => foto(f.img, f.cap, 210, "center 25%")).join("")}</div>
        <p>${sinViuda(ISIDRO.texto)}</p>`;
    case "puerta": {
      const destino = n.a === "panorama" ? null : HISTORIAS.find(x => x.id === n.a);
      return `<span class="n-eyebrow">${n.t}</span><span class="p-dest">${destino ? sinViuda(destino.titulo) : "Panorama completo"} <span aria-hidden="true">→</span></span>`;
    }
  }
}

ORDEN.forEach(sec => {
  const R = REGION[sec];
  const grupo = document.createElement("div");
  grupo.className = "grupo";
  grupo.dataset.sec = sec;
  grupo.style.setProperty("--c2", colorDe(sec));
  NODOS[sec].forEach((n, i) => {
    const el = document.createElement(n.tipo === "puerta" ? "button" : "div");
    if (n.tipo === "puerta") { el.type = "button"; el.dataset.a = n.a; }
    el.className = `nodo n-${n.tipo}`;
    el.dataset.ref = `${sec}:${n.id}`;
    el.style.left = (R.x + n.x) + "px";
    el.style.top = (R.y + n.y) + "px";
    el.style.width = n.w + "px";
    if (n.a && n.a !== "panorama") el.style.setProperty("--c3", colorDe(n.a));
    el.innerHTML = htmlNodo(sec, n);
    grupo.appendChild(el);
  });
  capaNodos.appendChild(grupo);
});

/* ---------- Líneas de luz ---------- */
const NS = "http://www.w3.org/2000/svg";
svgHilos.setAttribute("viewBox", `0 0 ${MUNDO_W} ${ALTO_TOTAL}`);
svgHilos.setAttribute("width", MUNDO_W);
svgHilos.setAttribute("height", ALTO_TOTAL);

function nodoPorRef(ref) { return capaNodos.querySelector(`[data-ref="${ref}"]`); }
function centro(el) { return { x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 }; }

function curva(a, b, sag) {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  return `M ${a.x} ${a.y} Q ${mx} ${my + d * sag} ${b.x} ${b.y}`;
}

function dibujarHilos() {
  svgHilos.innerHTML = `<defs>
    ${PUENTES.map((p, i) => {
      const [s1] = p.de.split(":"), [s2] = p.a.split(":");
      return `<linearGradient id="g${i}" gradientUnits="userSpaceOnUse"></linearGradient>`;
    }).join("")}
  </defs>`;
  /* Máscara: las líneas se cortan donde pasan sobre textos sin fondo (títulos y conclusión) */
  /* hueco con borde difuminado: varias capas de gris, así la línea se desvanece en lugar de cortarse */
  const capasHueco = [[90, "#e6e6e6"], [70, "#b3b3b3"], [52, "#7a7a7a"], [36, "#3d3d3d"], [22, "#000"]];
  const huecos = [...capaNodos.querySelectorAll(".n-titulo, .n-conclusion, .n-cifra")].map(el =>
    capasHueco.map(([p, gris]) =>
      `<rect x="${el.offsetLeft - p}" y="${el.offsetTop - p}" width="${el.offsetWidth + p * 2}" height="${el.offsetHeight + p * 2}" rx="${28 + p}" fill="${gris}"/>`
    ).join("")
  ).join("");
  svgHilos.querySelector("defs").insertAdjacentHTML("beforeend",
    `<mask id="sinTexto" maskUnits="userSpaceOnUse" x="0" y="0" width="${MUNDO_W}" height="${ALTO_TOTAL}">
       <rect x="0" y="0" width="${MUNDO_W}" height="${ALTO_TOTAL}" fill="white"/>${huecos}
     </mask>`);
  const capa = document.createElementNS(NS, "g");
  capa.setAttribute("mask", "url(#sinTexto)");
  svgHilos.appendChild(capa);

  const trazar = (a, b, color, clase, sag, extra = {}) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "hilo " + clase);
    Object.entries(extra).forEach(([k, v]) => g.dataset[k] = v);
    const d = curva(a, b, sag);
    g.innerHTML = `<path class="h-halo" d="${d}" stroke="${color}"/>
      <path class="h-linea" d="${d}" stroke="${color}"/>
      <path class="h-luz" d="${d}"/>`;
    capa.appendChild(g);
    return g;
  };
  ORDEN.forEach(sec => {
    HILOS[sec].forEach(([x, y]) => {
      const A = nodoPorRef(`${sec}:${x}`), B = nodoPorRef(`${sec}:${y}`);
      if (A && B) trazar(centro(A), centro(B), colorDe(sec), "sec-" + sec, 0.08, { sec });
    });
  });
  PUENTES.forEach((p, i) => {
    const A = nodoPorRef(p.de), B = nodoPorRef(p.a);
    if (!A || !B) return;
    const a = centro(A), b = centro(B);
    const grad = svgHilos.querySelector(`#g${i}`);
    grad.setAttribute("x1", a.x); grad.setAttribute("y1", a.y);
    grad.setAttribute("x2", b.x); grad.setAttribute("y2", b.y);
    grad.innerHTML = `<stop offset="0" stop-color="${colorDe(p.de.split(":")[0])}"/><stop offset="1" stop-color="${colorDe(p.a.split(":")[0])}"/>`;
    trazar(a, b, `url(#g${i})`, "puente" + (p.viaje ? " viaje" : " secundario"), 0.12, { de: p.de.split(":")[0], a: p.a.split(":")[0] });
  });
  /* largo de cada línea para animar la luz que la recorre */
  svgHilos.querySelectorAll(".h-luz").forEach((p, i) => {
    const L = p.getTotalLength();
    p.style.setProperty("--L", L);
    p.style.strokeDasharray = `90 ${L}`;
  });
}

/* ---------- Cámara ---------- */
function aplicarCam(animar = true, dur = 1.4) {
  mundo.style.transition = animar ? `transform ${dur}s cubic-bezier(.6, .02, .2, 1)` : "none";
  mundo.style.transform = `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})`;
}

function altoRegion(sec) {
  let max = 0;
  capaNodos.querySelectorAll(`.grupo[data-sec="${sec}"] .nodo`).forEach(n => {
    max = Math.max(max, n.offsetTop + n.offsetHeight - REGION[sec].y);
  });
  return max + 60;
}

function camSeccion(sec) {
  const vw = window.innerWidth, vh = window.innerHeight;
  const s = Math.min(1.05, (vw - 80) / REGION_W);
  const R = REGION[sec];
  return { s, x: vw / 2 - s * (R.x + REGION_W / 2), y: ARRIBA - s * R.y };
}

function camPanorama() {
  const vw = window.innerWidth, vh = window.innerHeight;
  /* encuadra la mariposa y todo el contenido */
  let fin = MUNDO_H;
  capaNodos.querySelectorAll(".nodo").forEach(n => { fin = Math.max(fin, n.offsetTop + n.offsetHeight + 40); });
  const s = Math.min((vw - 40) / MUNDO_W, (vh - 170) / fin);
  return { s, x: (vw - s * MUNDO_W) / 2, y: 76 + (vh - 160 - s * fin) / 2 };
}

/* ---------- Desplazamiento nativo dentro de cada sección ----------
   El tablero usa el scroll propio del navegador: es el más fluido con trackpad.
   El "marco" mide exactamente lo que ocupa la sección, así no se sale de ella. */
const desliza = tablero.querySelector(".desliza");
const marco = tablero.querySelector(".marco");
const pista = tablero.querySelector(".tablero-pista");
let objetivoY = 0, animandoY = false;   /* (se conservan por compatibilidad) */

function ajustarMarco() {
  const vh = window.innerHeight;
  if (ORDEN.includes(seccion)) {
    marco.style.height = Math.max(vh, Math.ceil(ARRIBA + cam.s * altoRegion(seccion) + 40)) + "px";
  } else {
    marco.style.height = vh + "px";
  }
}

desliza.addEventListener("scroll", () => {
  if (desliza.scrollTop > 10) pista.classList.add("oculta");
}, { passive: true });

function deslizar(delta) { desliza.scrollBy({ top: delta, behavior: "smooth" }); }

/* ---------- Ir a una sección o al panorama ---------- */
/* ---------- Recorrido entre secciones ----------
   La mariposa (imagen en su propia capa) se desliza de una sección a otra
   mientras una línea de luz se dibuja por el camino. Las tarjetas se ocultan
   un instante y reaparecen al llegar: así el movimiento es fluido. */
const lienzo = tablero.querySelector(".viaje-linea");
const ctxV = lienzo.getContext("2d");

function medirLienzo() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  lienzo.width = window.innerWidth * dpr;
  lienzo.height = window.innerHeight * dpr;
  ctxV.setTransform(dpr, 0, 0, dpr, 0, 0);
}
medirLienzo();

/* Puntos del camino (en coordenadas de la mariposa gigante) */
function caminoEntre(de, a) {
  const centroSec = s => ({ x: REGION[s].x + REGION_W / 2, y: REGION[s].y + 500 });
  const p = PUENTES.find(x => x.viaje && x.de.startsWith(de + ":") && x.a.startsWith(a + ":"))
         || PUENTES.find(x => x.viaje && x.de.startsWith(a + ":") && x.a.startsWith(de + ":"));
  let A, B;
  if (p) {
    const nA = nodoPorRef(p.de), nB = nodoPorRef(p.a);
    A = centro(nA); B = centro(nB);
    if (!p.de.startsWith(de + ":")) [A, B] = [B, A];
  } else {
    A = de === "panorama" ? { x: MUNDO_W / 2, y: MUNDO_H / 2 } : centroSec(de);
    B = a === "panorama" ? { x: MUNDO_W / 2, y: MUNDO_H / 2 } : centroSec(a);
  }
  const d = Math.hypot(B.x - A.x, B.y - A.y);
  const C = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 + d * 0.12 };
  return { A, B, C };
}

function puntoCurva(c, t) {
  const u = 1 - t;
  return { x: u * u * c.A.x + 2 * u * t * c.C.x + t * t * c.B.x, y: u * u * c.A.y + 2 * u * t * c.C.y + t * t * c.B.y };
}

function dibujarViaje(c, prog, k, colA, colB, alfa) {
  ctxV.clearRect(0, 0, window.innerWidth, window.innerHeight);
  if (alfa <= 0) return;
  const pts = [];
  const n = 60;
  for (let i = 0; i <= n * prog; i++) {
    const p = puntoCurva(c, i / n);
    pts.push({ x: cam.x + p.x * cam.s, y: cam.y + p.y * cam.s });
  }
  if (pts.length < 2) return;
  const g = ctxV.createLinearGradient(pts[0].x, pts[0].y, pts[pts.length - 1].x, pts[pts.length - 1].y);
  g.addColorStop(0, colA); g.addColorStop(1, colB);
  const trazo = (ancho, op) => {
    ctxV.globalAlpha = op * alfa;
    ctxV.lineWidth = ancho;
    ctxV.strokeStyle = g;
    ctxV.beginPath();
    pts.forEach((p, i) => i ? ctxV.lineTo(p.x, p.y) : ctxV.moveTo(p.x, p.y));
    ctxV.stroke();
  };
  ctxV.lineCap = "round"; ctxV.lineJoin = "round";
  trazo(26, .18); trazo(12, .3); trazo(4, 1);
  /* chispa de luz en la punta */
  const f = pts[pts.length - 1];
  const rg = ctxV.createRadialGradient(f.x, f.y, 0, f.x, f.y, 26);
  rg.addColorStop(0, "rgba(255, 244, 220, .95)"); rg.addColorStop(1, "rgba(255, 244, 220, 0)");
  ctxV.globalAlpha = alfa;
  ctxV.fillStyle = rg;
  ctxV.beginPath(); ctxV.arc(f.x, f.y, 26, 0, Math.PI * 2); ctxV.fill();
  ctxV.globalAlpha = 1;
}

/* Al llegar, una luz recorre una vez las líneas de la sección (no se queda animando: así el scroll va fluido) */
let tLuz;
function luzDeLlegada() {
  tablero.classList.remove("recien");
  void tablero.offsetWidth;
  tablero.classList.add("recien");
  clearTimeout(tLuz);
  tLuz = setTimeout(() => tablero.classList.remove("recien"), 4200);
}

const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function marcarNav(dest) {
  tablero.querySelectorAll(".nav-secciones button").forEach(b => b.classList.toggle("activo", b.dataset.sec === dest));
  tablero.querySelector(".nav-panorama").classList.toggle("activo", dest === "panorama");
}

function ir(dest, inmediato = false) {
  const anterior = seccion;
  if (dest === anterior || (ocupado && !inmediato)) return;
  const destino = dest === "panorama" ? camPanorama() : camSeccion(dest);
  animandoY = false;

  if (inmediato || !anterior) {
    seccion = dest; tablero.dataset.sec = dest;
    cam = destino; aplicarCam(false);
    ajustarMarco(); desliza.scrollTop = 0;
    actualizarSiguiente(); marcarNav(dest);
    luzDeLlegada();
    return;
  }

  ocupado = true;
  marcarNav(dest);
  /* el scroll se convierte en posición de cámara para empezar el viaje desde donde está */
  cam.y -= desliza.scrollTop;
  desliza.scrollTop = 0;
  marco.style.height = window.innerHeight + "px";
  aplicarCam(false);
  const inicio = { ...cam };
  const camino = caminoEntre(anterior, dest);
  const colA = anterior === "panorama" ? "#FFF6E6" : colorDe(anterior);
  const colB = dest === "panorama" ? "#FFF6E6" : colorDe(dest);
  const dur = 1500;
  tablero.classList.add("viajando");
  tablero.classList.remove("llegando");
  let t0 = null;

  function cuadro(ts) {
    if (t0 === null) t0 = ts;
    const t = Math.min(1, (ts - t0) / dur);
    const e = suave(t);
    cam = {
      s: inicio.s + (destino.s - inicio.s) * e,
      x: inicio.x + (destino.x - inicio.x) * e,
      y: inicio.y + (destino.y - inicio.y) * e
    };
    aplicarCam(false);
    dibujarViaje(camino, Math.min(1, t * 1.25), cam.s, colA, colB, t < .85 ? 1 : 1 - (t - .85) / .15);
    if (t < 1) { requestAnimationFrame(cuadro); return; }
    ctxV.clearRect(0, 0, window.innerWidth, window.innerHeight);
    seccion = dest; tablero.dataset.sec = dest;
    cam = destino; aplicarCam(false);
    ajustarMarco(); desliza.scrollTop = 0;
    actualizarSiguiente();
    luzDeLlegada();
    tablero.classList.add("llegando");
    tablero.classList.remove("viajando");
    setTimeout(() => tablero.classList.remove("llegando"), 600);
    ocupado = false;
  }
  /* primero se ocultan las tarjetas, luego empieza el recorrido */
  setTimeout(() => requestAnimationFrame(cuadro), 200);
}

/* Entrar: la mariposa de la portada se acerca al ala (elemento pequeño y ligero)
   y el tablero aparece encima ya colocado en su sección */
function zoomPortada(id, S) {
  const h = HISTORIAS.find(x => x.id === id);
  const [x, y, w, hh] = h.ala;
  const r = zoomLanding.getBoundingClientRect();
  const k = r.width / IMG_W;
  const cx = (x + w / 2) * k, cy = (y + hh / 2) * k;
  const tx = window.innerWidth / 2 - r.left - S * cx;
  const ty = window.innerHeight / 2 - r.top - S * cy;
  return `translate(${tx}px, ${ty}px) scale(${S})`;
}

function abrir(i) {
  if (ocupado) return;
  ocupado = true;
  clearTimeout(temporizador);
  hoverActual = null;
  delete escenario.dataset.hover;
  mariposa.style.transition = "none";
  mariposa.style.transform = "";
  capaPuntos.querySelectorAll(".activo").forEach(p => p.classList.remove("activo"));
  const id = HISTORIAS[i].id;

  /* el tablero se prepara invisible en su sección */
  enTablero = true;
  seccion = null;
  ir(id, true);
  pista.classList.remove("oculta");

  escenario.classList.add("enfocando");
  document.body.classList.add("enfocando");
  zoomLanding.style.transition = "transform 1s cubic-bezier(.55, .05, .3, 1)";
  zoomLanding.style.transform = zoomPortada(id, 3.4);

  setTimeout(() => {
    tablero.classList.add("abierto");
    tablero.setAttribute("aria-hidden", "false");
  }, 600);
  setTimeout(() => {
    document.body.classList.add("abierto");
    mariposa.style.transition = "";
    ocupado = false;
    tablero.querySelector(".cerrar").focus({ preventScroll: true });
  }, 1150);
}

function cerrarTablero() {
  if (!enTablero || ocupado) return;
  ocupado = true;
  visor.hidden = true;
  const id = ORDEN.includes(seccion) ? seccion : "ul";
  /* la portada vuelve a aparecer acercada y regresa a su tamaño */
  zoomLanding.style.transition = "none";
  zoomLanding.style.transform = zoomPortada(id, 3.4);
  document.body.classList.remove("abierto");
  void zoomLanding.offsetWidth;
  tablero.classList.remove("abierto");
  tablero.setAttribute("aria-hidden", "true");
  requestAnimationFrame(() => {
    zoomLanding.style.transition = "transform 1s cubic-bezier(.45, .05, .25, 1)";
    zoomLanding.style.transform = "";
  });
  setTimeout(() => {
    escenario.classList.remove("enfocando");
    document.body.classList.remove("enfocando");
    enTablero = false;
    seccion = null;
    ocupado = false;
  }, 1050);
}

/* ---------- Navegación ---------- */
const navSec = tablero.querySelector(".nav-secciones");
HISTORIAS.forEach(h => {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.sec = h.id;
  b.style.setProperty("--c2", h.c2);
  b.innerHTML = `<span class="nav-punto"></span><span class="nav-txt">${h.titulo}</span>`;
  b.addEventListener("click", () => ir(h.id));
  navSec.appendChild(b);
});
tablero.querySelector(".nav-panorama").addEventListener("click", () => ir("panorama"));

/* Botón fijo para avanzar a la siguiente sección (esquina inferior derecha) */
const btnSig = tablero.querySelector(".siguiente");
const SIGUIENTE = { ul: "ur", ur: "ll", ll: "lr", lr: "panorama", panorama: "ul" };
function actualizarSiguiente() {
  const dest = SIGUIENTE[seccion];
  if (!dest) return;
  const h = HISTORIAS.find(x => x.id === dest);
  btnSig.dataset.a = dest;
  /* en la sección 2 la siguiente queda abajo a la izquierda: el botón va de ese lado */
  btnSig.classList.toggle("izquierda", seccion === "ur");
  btnSig.style.setProperty("--c3", h ? h.c2 : "#7A8B99");
  btnSig.querySelector(".p-dest").innerHTML = '<span class="flecha-izq" aria-hidden="true">← </span>' + (h ? h.titulo : "Panorama completo") + ' <span class="flecha-der" aria-hidden="true">→</span>';
}
btnSig.addEventListener("click", () => ir(btnSig.dataset.a));
tablero.querySelector(".cerrar").addEventListener("click", cerrarTablero);

capaNodos.addEventListener("click", e => {
  const f = e.target.closest(".foto");
  if (f && seccion !== "panorama") { abrirFoto(f); return; }
  /* en el panorama, tocar una sección la abre */
  const g = e.target.closest(".grupo");
  if (g && seccion === "panorama") ir(g.dataset.sec);
});

document.addEventListener("keydown", e => {
  if (!enTablero) return;
  if (!visor.hidden) {
    if (e.key === "Escape") visor.hidden = true;
    if (e.key === "ArrowRight") mostrarFoto(fotoActual + 1);
    if (e.key === "ArrowLeft") mostrarFoto(fotoActual - 1);
    return;
  }
  const i = ORDEN.indexOf(seccion);
  if (e.key === "Escape") cerrarTablero();
  if (e.key === "ArrowRight") ir(i < 0 ? "ul" : (i === 3 ? "panorama" : ORDEN[i + 1]));
  if (e.key === "ArrowLeft") ir(i <= 0 ? (seccion === "panorama" ? "lr" : "ul") : ORDEN[i - 1]);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    deslizar(e.key === "ArrowDown" ? 160 : -160);
  }
});

/* ---------- Fotos ampliadas (galería de la sección) ---------- */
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

function abrirFoto(b) {
  const grupo = b.closest(".grupo");
  galeria = [...grupo.querySelectorAll(".foto")];
  visor.hidden = false;
  mostrarFoto(galeria.indexOf(b));
  visor.querySelector(".visor-next").focus({ preventScroll: true });
}
visor.querySelector(".visor-prev").addEventListener("click", e => { e.stopPropagation(); mostrarFoto(fotoActual - 1); });
visor.querySelector(".visor-next").addEventListener("click", e => { e.stopPropagation(); mostrarFoto(fotoActual + 1); });
visor.querySelector(".visor-cerrar").addEventListener("click", () => { visor.hidden = true; });
visor.addEventListener("click", e => { if (e.target === visor) visor.hidden = true; });

let tResize;
window.addEventListener("resize", () => {
  clearTimeout(tResize);
  tResize = setTimeout(dibujarHilos, 300);
  medirLienzo();
  if (!enTablero || !seccion) return;
  cam = seccion === "panorama" ? camPanorama() : camSeccion(seccion);
  aplicarCam(false);
  ajustarMarco();
});
dibujarHilos();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(dibujarHilos);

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

  function sprite(tono) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${tono}, 1)`);
    g.addColorStop(1, `rgba(${tono}, 0)`);
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return c;
  }
  const SPRITE_A = sprite("255, 236, 190"), SPRITE_B = sprite("255, 255, 245");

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
      /* se dibuja una imagen precalculada (mucho más ligero que crear degradados cada cuadro) */
      ctx.globalAlpha = p.alfa * (0.6 + 0.4 * Math.sin(p.fase * 2));
      const t = p.r * 2.5;
      ctx.drawImage(p.tono === "255, 236, 190" ? SPRITE_A : SPRITE_B, p.x - t, p.y - t, t * 2, t * 2);
    }
    if (!quieto) requestAnimationFrame(dibujar);
  }

  window.addEventListener("resize", medir);
  medir();
  dibujar();
})();

/* =========================================================
   Música de fondo (monarch.mp3)
   Los navegadores no dejan sonar audio hasta que la persona
   interactúa: empieza con el primer clic o tecla, con un fundido suave.
   ========================================================= */
(function musicaDeFondo() {
  const musica = document.getElementById("musica");
  const btn = document.querySelector(".sonido");
  if (!musica || !btn) return;
  const VOLUMEN = 0.45;
  let activo = true, sonando = false, tFade;

  function fundido(destino, fin) {
    clearInterval(tFade);
    tFade = setInterval(() => {
      const v = musica.volume + (destino > musica.volume ? 0.03 : -0.03);
      if ((destino > musica.volume && v >= destino) || (destino <= musica.volume && v <= destino)) {
        musica.volume = Math.max(0, Math.min(1, destino)); clearInterval(tFade); if (fin) fin();
      } else musica.volume = Math.max(0, Math.min(1, v));
    }, 60);
  }
  function marcar() {
    btn.classList.toggle("apagado", !activo);
    btn.setAttribute("aria-label", activo ? "Silenciar música" : "Activar música");
    btn.setAttribute("aria-pressed", String(!activo));
  }
  function tocar() {
    if (!activo || sonando) return;
    musica.volume = 0;
    const p = musica.play();
    if (p && p.then) p.then(() => { sonando = true; fundido(VOLUMEN); }).catch(() => {});
  }
  ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, tocar, { passive: true }));
  btn.addEventListener("pointerdown", e => e.stopPropagation());
  btn.addEventListener("click", e => {
    e.stopPropagation();
    activo = !activo;
    marcar();
    if (activo) { sonando = false; tocar(); }
    else fundido(0, () => { musica.pause(); sonando = false; });
  });
  marcar();
  tocar();   /* por si el navegador permite reproducir de inmediato */
})();
