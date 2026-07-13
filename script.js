/* ======================================================
   EDITA AQUI TU MENSAJE
====================================================== */
const MENSAJE = [
  "Hola, amor, soy yo.",
  "Hay cosas que quiero decirte",
  "y lo primero es perdón.",
  "Perdón por ser una mala persona contigo,",
  "mal novio,",
  "mal recordando las cosas",
  "y malo en otros aspectos.",
  "La verdad, te quiero pedir perdón",
  "por todas esas veces que te desilusioné",
  "y te fallé y quedé mal;",
  "en serio lo lamento.",
  "Si sientes que te mentí, fallé, ignoré,",
  "desilusioné y te hice sentir mal,",
  "la verdad, lo siento.",
  "Mi única intención genuina contigo",
  "es que la pases bien",
  "y te sientas bien y segura conmigo.",
  "Me mata saber que muchas veces",
  "soy causante de tus lágrimas",
  "y la verdad no es algo que me enorgullezca;",
  "me avergüenza mucho saber eso.",
  "En serio, perdón por haberte fallado;",
  "solo te digo que te amo y te quiero,",
  "que genuinamente siento cariño, aprecio y amor por ti.",
  "Hay algo que te quiero decir:",
  "que, por más que te quiera y ame,",
  "por favor, si todo lo que hago te hace mal",
  "y no estás segura de si es lo mejor para ti,",
  "por favor, si te encuentras en una situación así,",
  "te pido que por favor te priorices a ti;",
  "tú eres prioridad,",
  "incluso antes que mi amor;",
  "por favor, estoy más tranquilo sabiendo que estás bien y feliz,",
  "antes que saber que te encuentras en una especie de limbo",
  "en saber si te hace bien o no.",
  "Nuevamente te pido perdón,",
  "lo siento mucho."
];

/* Nombres validos que desbloquean el mensaje (no importan mayusculas/acentos) */
const NOMBRES_VALIDOS = [
  "bryan becker",
  "bryan becker francisco pascual"
];

/* Frases tristes cuando la respuesta es incorrecta (se elige una al azar) */
const FRASES_TRISTES = [
  "No sabes quien te ama :(?",
  "Lo siento, esa no es la respuesta...",
  "Piensalo un poco mas :("
];

const VELOCIDAD_PALABRA = 260;
const PAUSA_ENTRE_LINEAS = 1000;
const PAUSA_FINAL = 1600;

/* ---------- referencias ---------- */

const gateScreen = document.getElementById('gate-screen');
const gateForm = document.getElementById('gate-form');
const gateInput = document.getElementById('gate-input');
const gateError = document.getElementById('gate-error');
const skipBtn = document.getElementById('skip-btn');
const answerBtn = document.querySelector('.answer-btn');

const stage = document.getElementById('stage');
const stageScroll = document.getElementById('stage-scroll');
const linesContainer = document.getElementById('lines');

const finalScreen = document.getElementById('final-screen');
const replayBtn = document.getElementById('replay-btn');
const blackout = document.getElementById('blackout');

const music = document.getElementById('bg-music');
const bokehEls = document.querySelectorAll('.bokeh');

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ---------- normalizacion y validacion del nombre ---------- */

function normalizar(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function esNombreValido(valor) {
  const limpio = normalizar(valor);
  return NOMBRES_VALIDOS.includes(limpio);
}

gateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const valor = gateInput.value;

  if (valor.trim() === '') {
    mostrarError('Escribe un nombre primero.');
    return;
  }

  if (esNombreValido(valor)) {
    desbloquear();
  } else {
    mostrarError(FRASES_TRISTES[Math.floor(Math.random() * FRASES_TRISTES.length)]);
  }
});

function mostrarError(texto) {
  gateError.textContent = texto;
  gateError.classList.add('show');
  gateInput.classList.remove('shake');
  void gateInput.offsetWidth;
  gateInput.classList.add('shake');
}

function desbloquear() {
  gateScreen.style.display = 'none';
  startExperience();
}

/* ---------- el boton skip huye del cursor ---------- */

function posicionInicialSkip() {
  const rect = answerBtn.getBoundingClientRect();
  const gap = 14;
  skipBtn.style.left = (rect.right + gap) + 'px';
  skipBtn.style.top = rect.top + 'px';
}

function moverSkipLejosDe(x, y) {
  const btnRect = skipBtn.getBoundingClientRect();
  const margen = 20;
  const maxX = window.innerWidth - btnRect.width - margen;
  const maxY = window.innerHeight - btnRect.height - margen;

  let nuevoX, nuevoY, intentos = 0;
  do {
    nuevoX = margen + Math.random() * (maxX - margen);
    nuevoY = margen + Math.random() * (maxY - margen);
    intentos++;
  } while (
    Math.hypot(nuevoX - x, nuevoY - y) < 180 && intentos < 12
  );

  skipBtn.style.left = nuevoX + 'px';
  skipBtn.style.top = nuevoY + 'px';
}

function distanciaAlSkip(x, y) {
  const r = skipBtn.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  return Math.hypot(cx - x, cy - y);
}

document.addEventListener('mousemove', (e) => {
  if (gateScreen.style.display === 'none') return;
  if (distanciaAlSkip(e.clientX, e.clientY) < 140) {
    moverSkipLejosDe(e.clientX, e.clientY);
  }
});

skipBtn.addEventListener('touchstart', (e) => {
  if (gateScreen.style.display === 'none') return;
  e.preventDefault();
  const touch = e.touches[0];
  moverSkipLejosDe(touch.clientX, touch.clientY);
}, { passive: false });

window.addEventListener('resize', () => {
  if (gateScreen.style.display !== 'none') {
    posicionInicialSkip();
  }
});

/* ---------- movimiento aleatorio de los circulos glow ---------- */

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function driftBokeh(el) {
  const dx = randomBetween(-70, 70);
  const dy = randomBetween(-60, 60);
  const scale = randomBetween(0.85, 1.25);
  const duration = randomBetween(5, 10);
  el.style.transitionDuration = duration + 's';
  el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
  setTimeout(() => driftBokeh(el), duration * 1000);
}

function startBokehMotion() {
  bokehEls.forEach((el, i) => {
    setTimeout(() => driftBokeh(el), i * 350);
  });
}

/* ---------- revelado de texto: parrafo pre-renderizado, sin reflow ---------- */

function construirParrafo() {
  linesContainer.innerHTML = '';
  const palabras = [];

  MENSAJE.forEach((linea) => {
    const words = linea.split(' ');
    words.forEach((word, i) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      linesContainer.appendChild(span);
      palabras.push({ el: span, finDeLinea: i === words.length - 1 });
    });
  });

  return palabras;
}

function scrollSiHaceFalta(el) {
  const cont = stageScroll.getBoundingClientRect();
  const pos = el.getBoundingClientRect();
  const margen = 48;
  if (pos.bottom > cont.bottom - margen || pos.top < cont.top + margen) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

async function revelarParrafo(palabras) {
  for (const { el, finDeLinea } of palabras) {
    el.classList.add('show');
    scrollSiHaceFalta(el);
    await wait(VELOCIDAD_PALABRA);
    if (finDeLinea) {
      await wait(PAUSA_ENTRE_LINEAS);
    }
  }
}

async function runSequence() {
  const palabras = construirParrafo();
  await revelarParrafo(palabras);
  await wait(PAUSA_FINAL);

  /* fundido a negro: absolutamente todo (fondo, bokeh, viñeta, texto) se oscurece */
  blackout.classList.add('show');
  await wait(2400);

  finalScreen.style.display = 'flex';
  requestAnimationFrame(() => finalScreen.classList.add('show'));
  await wait(1200);

  /* se retira el negro para revelar la pantalla final, que ya es oscura */
  blackout.classList.remove('show');
}

function startExperience() {
  stage.style.display = 'flex';
  finalScreen.style.display = 'none';
  finalScreen.classList.remove('show');
  blackout.classList.remove('show');
  linesContainer.innerHTML = '';

  music.currentTime = 0;
  music.volume = 0.7;
  music.play().catch(() => {});

  runSequence();
}

replayBtn.addEventListener('click', () => {
  finalScreen.classList.remove('show');
  blackout.classList.remove('show');
  setTimeout(() => {
    finalScreen.style.display = 'none';
    stage.style.display = 'none';
    gateInput.value = '';
    gateError.classList.remove('show');
    gateScreen.style.display = 'flex';
    posicionInicialSkip();
  }, 400);
});

/* ---------- inicio ---------- */

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    requestAnimationFrame(() => requestAnimationFrame(posicionInicialSkip));
  });
} else {
  requestAnimationFrame(() => requestAnimationFrame(posicionInicialSkip));
}
startBokehMotion();
