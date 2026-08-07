const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scenes = document.querySelectorAll('.scene');
const mensajes = [
  { tipo: 'mio', texto: 'Amor de mi vida, te amo demasiado. Te deseo buenos días. Cuando leas esto quiero que sepas lo mucho que importas para mí. Y te amo, Sol de mi vida.' },
  { tipo: 'ella', texto: 'Buenos días mi amor. Solo quiero agradecerte por estar siempre a mi lado, no sabes lo que has logrado hacer en mí. Contigo me siento completa y feliz. Te amo demasiado. Muchas gracias.' },
  { tipo: 'mio', texto: '¿Cómo te amo yo? Tengo que agradecerle a Dios y a la vida por tan maravilloso regalo.' },
  { tipo: 'ella', texto: 'Eres todo para mí, pero no lo digo como algo pasajero. Lo digo como que soy la persona que más ama tu compañía, tus chistes, tu sonrisa. Te amo infinitamente.' },
  { tipo: 'ella', texto: 'Gracias a ti por hacerme tan feliz.' },
  { tipo: 'mio', texto: 'Tengo una última pregunta para ti…' }
];

function cambiarEscena(id) {
  const siguiente = document.getElementById(id);
  scenes.forEach((scene) => scene.classList.remove('active'));
  setTimeout(() => siguiente.classList.add('active'), reduceMotion ? 0 : 350);
}

document.querySelector('#btnComenzar').addEventListener('click', () => cambiarEscena('desk'));
const sobre = document.querySelector('#sobre');
const sacarCarta = document.querySelector('#sacarCarta');
let cartaEnCamino = false;

function continuarDesdeSobre() {
  if (cartaEnCamino) return;
  cartaEnCamino = true;
  sobre.classList.add('carta-sacada');
  sacarCarta.disabled = true;
  document.querySelector('#instruccionSobre').textContent = 'Abriendo tu carta…';
  setTimeout(() => cambiarEscena('carta'), reduceMotion ? 0 : 700);
}

sobre.addEventListener('click', () => {
  if (sobre.classList.contains('abierto')) { continuarDesdeSobre(); return; }
  sobre.classList.add('abierto');
  sobre.setAttribute('aria-expanded', 'true');
  sacarCarta.disabled = false;
  document.querySelector('#instruccionSobre').textContent = 'Toca la carta o este botón para continuar';
});
sacarCarta.addEventListener('click', continuarDesdeSobre);

document.querySelector('#continuarCarta').addEventListener('click', () => {
  cambiarEscena('chatScene');
  setTimeout(iniciarChat, reduceMotion ? 0 : 650);
});

function iniciarChat() {
  const chat = document.querySelector('#chatContainer');
  const typing = document.querySelector('#typing');
  chat.innerHTML = '';
  let index = 0;
  function siguienteMensaje() {
    if (index >= mensajes.length) { mostrarRespuestaCual(chat); return; }
    typing.style.display = 'flex';
    setTimeout(() => {
      typing.style.display = 'none';
      const message = mensajes[index++];
      const bubble = document.createElement('div');
      bubble.className = `bubble ${message.tipo}`;
      bubble.textContent = message.texto;
      chat.appendChild(bubble);
      chat.scrollTop = chat.scrollHeight;
      setTimeout(siguienteMensaje, reduceMotion ? 40 : 2200);
    }, reduceMotion ? 40 : 1600);
  }
  siguienteMensaje();
}

function mostrarRespuestaCual(chat) {
  const action = document.createElement('button');
  action.className = 'reply-cual';
  action.textContent = 'Responder como ella: ¿Cuál?';
  chat.appendChild(action);
  chat.scrollTop = chat.scrollHeight;
  action.addEventListener('click', () => {
    action.remove();
    const bubble = document.createElement('div');
    bubble.className = 'bubble ella';
    bubble.textContent = '¿Cuál? 💗';
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
    setTimeout(() => cambiarEscena('proposal'), reduceMotion ? 0 : 1500);
  }, { once: true });
}

const btnNo = document.querySelector('#btnNo');
const respuestaNo = document.querySelector('#respuestaNo');
const frasesNo = ['¿Ese “no” vino con risita? 🤭', 'Ese botón está haciendo cosquillas digitales.', 'Canelita, el botón ya se encariñó contigo. ✦', 'Un lirio acaba de pedir revancha. ⚜', 'Ok… solo existe un botón: el “Sí”. ♡'];
let intentoNo = 0;
btnNo.addEventListener('click', () => {
  respuestaNo.textContent = frasesNo[Math.min(intentoNo, frasesNo.length - 1)];
  btnNo.textContent = ['¿Seguro?', 'Otra vez 😅', 'Ese no baila', 'Una más ⚜', 'ok, me hiciste reír'][Math.min(intentoNo, 4)];
  btnNo.animate([{ transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 380, iterations: 2 });
  intentoNo += 1;
  if (intentoNo >= frasesNo.length) {
    btnNo.style.display = 'none';
    document.querySelector('#btnSi').textContent = '♡ Sí, quiero';
  }
});

document.querySelector('#btnSi').addEventListener('click', () => {
  lanzarPetalos(55);
  cambiarEscena('final');
  setTimeout(() => { document.querySelector('#promesa').classList.remove('oculto'); document.querySelector('#promesa').classList.add('mostrar'); document.querySelector('#btnUltimo').classList.remove('oculto'); }, reduceMotion ? 0 : 900);
});
document.querySelector('#btnUltimo').addEventListener('click', () => cambiarEscena('teAmo'));

function crearElemento(clase, texto, permanent = false) {
  const element = document.createElement('span');
  element.className = clase; element.textContent = texto;
  element.style.left = `${Math.random() * 100}%`; element.style.fontSize = `${16 + Math.random() * 18}px`;
  element.style.setProperty('--drift', `${-90 + Math.random() * 180}px`); element.style.animationDuration = `${8 + Math.random() * 8}s`;
  document.querySelector(clase === 'corazon' ? '#corazones' : '#petalos').appendChild(element);
  setTimeout(() => element.remove(), permanent ? 4000 : 16500);
}
if (!reduceMotion) { setInterval(() => crearElemento('petalo', Math.random() > .5 ? '⚜' : '✿'), 850); setInterval(() => crearElemento('corazon', '♡'), 2400); }
function lanzarPetalos(cantidad) { if (reduceMotion) return; for (let i = 0; i < cantidad; i += 1) setTimeout(() => crearElemento('petalo', i % 2 ? '✿' : '♡', true), i * 25); }
