const tiltElements = document.querySelectorAll('[data-tilt]');

function applyTilt(event, el) {
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const rotateX = (y / rect.height - 0.5) * -10;
  const rotateY = (x / rect.width - 0.5) * 12;

  el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
}

tiltElements.forEach((el) => {
  el.addEventListener('mousemove', (event) => applyTilt(event, el));
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  });
});

document.addEventListener('mousemove', (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  document.querySelector('.orb-1').style.transform = `translate(${x * -30}px, ${y * -20}px)`;
  document.querySelector('.orb-2').style.transform = `translate(${x * 25}px, ${y * 18}px)`;
  document.querySelector('.orb-3').style.transform = `translate(${x * -16}px, ${y * 24}px)`;
});

document.querySelector('form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.target.querySelector('button');
  button.textContent = 'Готово ✓';
  button.disabled = true;
});
