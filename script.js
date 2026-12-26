const logo = document.querySelector('.wrapper');
const color = document.querySelector('#color');
const size = document.querySelector('#size');
const steps = document.querySelectorAll('[data-step]');

function updateLogo() {
  logo.style.setProperty('--ink', color.value);
  logo.style.setProperty('--scale', size.value / 100);
  document.querySelector('output[for=color]').value = color.value.toUpperCase();
  document.querySelector('output[for=size]').value = size.value + '%';
}

function showStep(step) {
  logo.dataset.stage = step;
  steps.forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.step === step);
  });
}

steps.forEach(button => {
  button.addEventListener('click', () => showStep(button.dataset.step));
});
color.addEventListener('input', updateLogo);
size.addEventListener('input', updateLogo);
document.querySelector('#reset').addEventListener('click', () => {
  color.value = color.defaultValue;
  size.value = size.defaultValue;
  updateLogo();
  showStep('3');
});

updateLogo();
showStep('3');
