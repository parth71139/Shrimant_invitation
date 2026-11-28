const arrival = document.querySelector('#arrival');
let revealed = false;
function revealInvitation() {
  if (revealed) return;
  revealed = true;
  arrival.classList.add('done');
  document.body.classList.add('revealed');
  window.setTimeout(() => arrival.remove(), 1200);
}
document.querySelector('#skipButton').addEventListener('click', revealInvitation);
window.setTimeout(revealInvitation, 5400);

const eventDate = new Date('2026-12-20T00:00:00+05:30');
const gujaratiNumber = new Intl.NumberFormat('gu-IN', {useGrouping: false});
const countdownFields = {
  days: document.querySelector('#days'),
  hours: document.querySelector('#hours'),
  minutes: document.querySelector('#minutes'),
  seconds: document.querySelector('#seconds')
};
function updateCountdown() {
  const remaining = Math.max(0, eventDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
  Object.entries(values).forEach(([unit, value]) => {
    countdownFields[unit].textContent = gujaratiNumber.format(value).padStart(2, '૦');
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

document.querySelector('#wishButton').addEventListener('click', (event) => {
  document.querySelector('#wishNote').textContent = 'તમારા પ્રેમ અને શુભેચ્છાઓ માટે આભાર!';
  showerPetals(36);
  event.currentTarget.animate([{transform: 'scale(1)'}, {transform: 'scale(1.06)'}, {transform: 'scale(1)'}], {duration: 380});
});

function showerPetals(count) {
  const container = document.querySelector('.petals');
  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement('i');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${3.2 + Math.random() * 3.8}s`;
    petal.style.animationDelay = `${Math.random() * 1.1}s`;
    petal.style.setProperty('--drift', `${Math.round(Math.random() * 200 - 100)}px`);
    container.append(petal);
    window.setTimeout(() => petal.remove(), 8500);
  }
}

const memorySlides = [...document.querySelectorAll('.photo')];
const memoryCount = document.querySelector('#memoryCount');
let memoryIndex = 0;
function showNextMemory() {
  memorySlides[memoryIndex].classList.remove('is-active');
  memoryIndex = (memoryIndex + 1) % memorySlides.length;
  memorySlides[memoryIndex].classList.add('is-active');
  memoryCount.textContent = `${gujaratiNumber.format(memoryIndex + 1)} / ${gujaratiNumber.format(memorySlides.length)}`;
}
document.querySelector('#nextMemory').addEventListener('click', showNextMemory);
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.setInterval(showNextMemory, 6200);
}
