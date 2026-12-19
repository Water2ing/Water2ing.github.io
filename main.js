const themeButton = document.querySelector('#theme');
const root = document.documentElement;

function applyTheme(theme) {
  root.dataset.theme = theme;
  const night = theme === 'night';
  themeButton.firstElementChild.textContent = night ? '☼' : '☾';
  themeButton.setAttribute('aria-label', night ? 'Switch to light mode' : 'Switch to dark mode');
}

const systemTheme = matchMedia('(prefers-color-scheme: light)');

function followSystemTheme() {
  applyTheme(systemTheme.matches ? 'day' : 'night');
}

followSystemTheme();
systemTheme.addEventListener('change', followSystemTheme);
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  systemTheme.removeEventListener('change', followSystemTheme);
  applyTheme(root.dataset.theme === 'night' ? 'day' : 'night');
});

const example = document.querySelector('#example');
example.querySelector('fieldset').disabled = false;

function showDivision() {
  const x = Number(example.querySelector('input:checked').value);
  const python = Math.floor(x / 2);
  const java = Math.trunc(x / 2);
  const matches = python === java;

  document.querySelector('#python').value = String(python).replace('-', '−');
  document.querySelector('#java').value = String(java).replace('-', '−');
  document.querySelector('#verdict').textContent = matches ? 'Match.' : 'Mismatch.';
  example.classList.toggle('match', matches);
  let reason = 'Python rounds down. Java truncates toward zero.';
  if (matches) {
    reason = x % 2 === 0 ? 'The division is exact.' : 'For positive inputs, both round down.';
  }
  document.querySelector('#reason').textContent = reason;
}

example.addEventListener('change', showDivision);
showDivision();
