// ===== FIREBASE INIT (Nibecar Cofeben) =====
const firebaseConfig = {
  projectId: 'nibecar-cofeben',
  appId: '1:88879103859:web:eb45dafc1677dc3c01cf06',
  databaseURL: 'https://nibecar-cofeben-default-rtdb.firebaseio.com',
  storageBucket: 'nibecar-cofeben.firebasestorage.app',
  apiKey: 'AIzaSyAI67WxeycsfvMUaDU1KdAqyHXGy7GSDLo',
  authDomain: 'nibecar-cofeben.firebaseapp.com',
  messagingSenderId: '88879103859',
  measurementId: 'G-W5GX3XSCER'
};

let auth = null;
let db = null;
let currentUser = null;

if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();
}

// ===== I18N =====
let currentLang = localStorage.getItem('Lernisy_lang') || 'es';
if (!window.LERNISY_I18N || !window.LERNISY_I18N[currentLang]) currentLang = 'es';

function t(key) {
  const dict = (window.LERNISY_I18N && window.LERNISY_I18N[currentLang]) || {};
  return dict[key] || (window.LERNISY_I18N && window.LERNISY_I18N.es && window.LERNISY_I18N.es[key]) || key;
}

function applyLanguage(lang) {
  if (!window.LERNISY_I18N || !window.LERNISY_I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem('Lernisy_lang', lang);
  document.documentElement.lang = lang;
  document.getElementById('lang-label').textContent = lang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = el.dataset.i18nPh;
    if (key) el.placeholder = t(key);
  });

  document.querySelectorAll('#menu-lang .dropdown-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.lang === lang);
  });

  updateThemeLabel();
  updateNickUI();
  updateNCModeUI();
}

// ===== TEMAS =====
let currentTheme = localStorage.getItem('Lernisy_theme') || 'abrasante';

function updateThemeLabel() {
  const lbl = document.getElementById('theme-label');
  if (lbl) lbl.textContent = t('theme.' + currentTheme);
}

function applyTheme(theme) {
  currentTheme = theme;
  document.body.dataset.theme = theme;
  localStorage.setItem('Lernisy_theme', theme);
  document.querySelectorAll('#menu-theme .dropdown-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.theme === theme);
  });
  updateThemeLabel();
  syncPrefsToCloud();
}

// ===== DROPDOWNS =====
const dropdownPairs = [
  { btn: document.getElementById('btn-theme'), menu: document.getElementById('menu-theme') },
  { btn: document.getElementById('btn-lang'), menu: document.getElementById('menu-lang') }
];

function closeAllDropdowns() {
  dropdownPairs.forEach(({ btn, menu }) => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
}

dropdownPairs.forEach(({ btn, menu }) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) {
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

document.addEventListener('click', closeAllDropdowns);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllDropdowns();
    closeAccountModal();
  }
});

document.querySelectorAll('#menu-theme .dropdown-item').forEach((item) => {
  item.addEventListener('click', () => {
    applyTheme(item.dataset.theme);
    closeAllDropdowns();
  });
});

document.querySelectorAll('#menu-lang .dropdown-item').forEach((item) => {
  item.addEventListener('click', () => {
    applyLanguage(item.dataset.lang);
    syncPrefsToCloud();
    closeAllDropdowns();
  });
});

// ===== MODAL CUENTA =====
const modalAccount = document.getElementById('modal-account');
const btnAccount = document.getElementById('btn-account');
const closeAccount = document.getElementById('close-account');
const ncAuthPanel = document.getElementById('nc-auth-panel');
const ncLogged = document.getElementById('nc-logged');
const ncForm = document.getElementById('nc-form');
const ncPass2 = document.getElementById('nc-pass2');
const ncSubmit = document.getElementById('nc-submit');
const ncMsg = document.getElementById('nc-msg');
const ncAvatar = document.getElementById('nc-avatar');
const ncUserName = document.getElementById('nc-user-name');
const ncUserEmail = document.getElementById('nc-user-email');
const accountBtnLabel = document.getElementById('account-btn-label');

function openAccountModal() {
  closeAllDropdowns();
  modalAccount.hidden = false;
}

function closeAccountModal() {
  modalAccount.hidden = true;
}

btnAccount.addEventListener('click', openAccountModal);
closeAccount.addEventListener('click', closeAccountModal);
modalAccount.addEventListener('click', (e) => {
  if (e.target === modalAccount) closeAccountModal();
});

function showMsg(el, text, isOk = false) {
  if (!text) {
    el.hidden = true;
    el.textContent = '';
    return;
  }
  el.textContent = text;
  el.classList.toggle('ok', isOk);
  el.hidden = false;
}

// Tabs Nibecar Cofeben (Login / Register)
let ncMode = 'login';
function updateNCModeUI() {
  ncPass2.hidden = ncMode !== 'register';
  ncPass2.required = ncMode === 'register';
  ncSubmit.textContent = ncMode === 'login' ? t('account.login') : t('account.register');
}

document.querySelectorAll('[data-nc-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    ncMode = tab.dataset.ncTab;
    document.querySelectorAll('[data-nc-tab]').forEach((el) => el.classList.remove('active'));
    tab.classList.add('active');
    showMsg(ncMsg, '');
    updateNCModeUI();
  });
});

ncForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!auth) return;
  showMsg(ncMsg, '');
  const email = document.getElementById('nc-email').value.trim();
  const pass = document.getElementById('nc-pass').value;
  if (ncMode === 'register') {
    if (pass !== ncPass2.value) {
      showMsg(ncMsg, t('account.err_pass_match'));
      return;
    }
  }
  ncSubmit.disabled = true;
  try {
    if (ncMode === 'login') {
      await auth.signInWithEmailAndPassword(email, pass);
    } else {
      await auth.createUserWithEmailAndPassword(email, pass);
    }
    ncForm.reset();
  } catch (err) {
    showMsg(ncMsg, err.message || 'Error');
  } finally {
    ncSubmit.disabled = false;
  }
});

document.getElementById('btn-google-login').addEventListener('click', async () => {
  if (!auth) return;
  showMsg(ncMsg, '');
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    await auth.signInWithPopup(provider);
  } catch (err) {
    if (err.code !== 'auth/popup-closed-by-user') {
      showMsg(ncMsg, err.message || 'Error');
    }
  }
});

document.getElementById('nc-logout').addEventListener('click', async () => {
  if (auth) await auth.signOut();
});

// ===== NICKNAME (Crear o Importar de Plux y vincular) =====
let nickMode = 'create';
const nickSetup = document.getElementById('nick-setup');
const nickLinked = document.getElementById('nick-linked');
const nickForm = document.getElementById('nick-form');
const nickInput = document.getElementById('nick-input');
const nickHint = document.getElementById('nick-hint');
const nickSubmit = document.getElementById('nick-submit');
const nickMsg = document.getElementById('nick-msg');
const nickDisplay = document.getElementById('nick-display');
const nickBadge = document.getElementById('nick-badge');

function updateNickUI() {
  const savedNick = localStorage.getItem('Lernisy_nickname');
  const savedSource = localStorage.getItem('Lernisy_nickname_source');

  if (nickMode === 'import') {
    nickHint.textContent = t('account.nick_hint_import');
    nickSubmit.textContent = t('account.nick_import_btn');
  } else {
    nickHint.textContent = t('account.nick_hint_create');
    nickSubmit.textContent = t('account.nick_save');
  }

  if (savedNick) {
    nickSetup.hidden = true;
    nickLinked.hidden = false;
    nickDisplay.textContent = '@' + savedNick;
    nickBadge.textContent = savedSource === 'plux' ? t('account.nick_linked_plux') : t('account.nick_active');
    accountBtnLabel.textContent = '@' + savedNick;
  } else {
    nickSetup.hidden = false;
    nickLinked.hidden = true;
    accountBtnLabel.textContent = currentUser
      ? (currentUser.displayName || currentUser.email.split('@')[0])
      : t('btn.account');
  }
}

document.querySelectorAll('[data-nick-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    nickMode = tab.dataset.nickTab;
    document.querySelectorAll('[data-nick-tab]').forEach((el) => el.classList.remove('active'));
    tab.classList.add('active');
    showMsg(nickMsg, '');
    updateNickUI();
  });
});

nickForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showMsg(nickMsg, '');
  const clean = nickInput.value.trim().replace(/^@+/, '').replace(/\s+/g, '_');
  if (clean.length < 3) {
    showMsg(nickMsg, t('account.err_nick_short'));
    return;
  }

  nickSubmit.disabled = true;
  try {
    if (nickMode === 'import' && db) {
      let pluxDoc = null;
      const byId = await db.collection('plux_usuarios').doc(clean).get();
      if (byId.exists) {
        pluxDoc = byId;
      } else {
        const q = await db.collection('plux_usuarios').where('nickname', '==', clean).limit(1).get();
        if (!q.empty) pluxDoc = q.docs[0];
      }

      if (!pluxDoc) {
        showMsg(nickMsg, t('account.err_plux_not_found'));
        return;
      }

      const pluxData = pluxDoc.data() || {};
      const finalNick = pluxData.nickname || clean;
      const docId = currentUser ? currentUser.uid : finalNick.toLowerCase();

      await db.collection('lernisy_usuarios').doc(docId).set({
        nickname: finalNick,
        linkedPlux: true,
        pluxDocId: pluxDoc.id,
        uid: currentUser ? currentUser.uid : (pluxData.uid || null),
        email: currentUser ? currentUser.email : (pluxData.email || null),
        photoUrl: pluxData.photoUrl || (currentUser ? currentUser.photoURL : null),
        tema: currentTheme,
        idioma: currentLang,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      localStorage.setItem('Lernisy_nickname', finalNick);
      localStorage.setItem('Lernisy_nickname_source', 'plux');
      showMsg(nickMsg, t('account.ok_linked_plux'), true);
      nickInput.value = '';
      updateNickUI();
    } else if (db) {
      const existing = await db.collection('lernisy_usuarios').where('nickname', '==', clean).limit(1).get();
      if (!existing.empty && (!currentUser || existing.docs[0].id !== currentUser.uid)) {
        showMsg(nickMsg, t('account.err_nick_taken'));
        return;
      }

      const docId = currentUser ? currentUser.uid : clean.toLowerCase();
      await db.collection('lernisy_usuarios').doc(docId).set({
        nickname: clean,
        linkedPlux: false,
        uid: currentUser ? currentUser.uid : null,
        email: currentUser ? currentUser.email : null,
        tema: currentTheme,
        idioma: currentLang,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      localStorage.setItem('Lernisy_nickname', clean);
      localStorage.setItem('Lernisy_nickname_source', 'lernisy');
      showMsg(nickMsg, t('account.ok_saved'), true);
      nickInput.value = '';
      updateNickUI();
    }
  } catch (err) {
    showMsg(nickMsg, err.message || 'Error');
  } finally {
    nickSubmit.disabled = false;
  }
});

document.getElementById('nick-unlink').addEventListener('click', () => {
  localStorage.removeItem('Lernisy_nickname');
  localStorage.removeItem('Lernisy_nickname_source');
  showMsg(nickMsg, '');
  updateNickUI();
});

async function syncPrefsToCloud() {
  if (!db || !currentUser) return;
  try {
    await db.collection('lernisy_usuarios').doc(currentUser.uid).set({
      tema: currentTheme,
      idioma: currentLang,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (_) {}
}

// ===== AUTH STATE LISTENER =====
if (auth) {
  auth.onAuthStateChanged(async (user) => {
    currentUser = user;
    if (user) {
      ncAuthPanel.hidden = true;
      ncLogged.hidden = false;
      ncUserName.textContent = user.displayName || user.email.split('@')[0];
      ncUserEmail.textContent = user.email || '';
      if (user.photoURL) {
        ncAvatar.innerHTML = `<img src="${user.photoURL}" alt="" />`;
      } else {
        ncAvatar.textContent = (user.displayName || user.email || 'U')[0].toUpperCase();
      }

      // Cargar perfil de Lernisy o detectar automáticamente el nickname de Plux
      if (db) {
        try {
          const lernisySnap = await db.collection('lernisy_usuarios').doc(user.uid).get();
          if (lernisySnap.exists) {
            const data = lernisySnap.data();
            if (data.nickname) {
              localStorage.setItem('Lernisy_nickname', data.nickname);
              localStorage.setItem('Lernisy_nickname_source', data.linkedPlux ? 'plux' : 'lernisy');
            }
            if (data.tema) applyTheme(data.tema);
            if (data.idioma && window.LERNISY_I18N[data.idioma]) applyLanguage(data.idioma);
          } else {
            const pluxSnap = await db.collection('plux_usuarios').doc(user.uid).get();
            if (pluxSnap.exists && pluxSnap.data().nickname) {
              const pNick = pluxSnap.data().nickname;
              await db.collection('lernisy_usuarios').doc(user.uid).set({
                nickname: pNick,
                linkedPlux: true,
                pluxDocId: pluxSnap.id,
                uid: user.uid,
                email: user.email,
                photoUrl: user.photoURL || pluxSnap.data().photoUrl || null,
                tema: currentTheme,
                idioma: currentLang,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              }, { merge: true });
              localStorage.setItem('Lernisy_nickname', pNick);
              localStorage.setItem('Lernisy_nickname_source', 'plux');
            }
          }
        } catch (_) {}
      }
    } else {
      ncAuthPanel.hidden = false;
      ncLogged.hidden = true;
    }
    updateNickUI();
  });
}

// Init
applyTheme(currentTheme);
applyLanguage(currentLang);
