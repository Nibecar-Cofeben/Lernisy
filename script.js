const pairs = [
  { btn: document.getElementById('btn-theme'), menu: document.getElementById('menu-theme') },
  { btn: document.getElementById('btn-lang'), menu: document.getElementById('menu-lang') }
];

function closeAll() {
  pairs.forEach(({ btn, menu }) => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
}

pairs.forEach(({ btn, menu }) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('open');
    closeAll();
    if (!isOpen) {
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', closeAll);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAll();
});

const themeLabel = document.getElementById('theme-label');
document.querySelectorAll('#menu-theme .dropdown-item').forEach((item) => {
  item.addEventListener('click', () => {
    const theme = item.dataset.theme;
    document.body.classList.remove('theme-night', 'theme-ocean', 'theme-forest');
    if (theme !== 'abrasive') document.body.classList.add('theme-' + theme);
    themeLabel.textContent = item.textContent;
    document.querySelectorAll('#menu-theme .dropdown-item').forEach((el) => el.classList.remove('active'));
    item.classList.add('active');
    closeAll();
  });
});

const langLabel = document.getElementById('lang-label');
document.querySelectorAll('#menu-lang .dropdown-item').forEach((item) => {
  item.addEventListener('click', () => {
    langLabel.textContent = item.dataset.lang;
    document.querySelectorAll('#menu-lang .dropdown-item').forEach((el) => el.classList.remove('active'));
    item.classList.add('active');
    closeAll();
  });
});
