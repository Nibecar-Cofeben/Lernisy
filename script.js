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

async function ensureAuthSession() {
  if (!auth) return null;
  if (auth.currentUser) return auth.currentUser;
  try {
    const cred = await auth.signInAnonymously();
    return cred.user;
  } catch (err) {
    console.warn('Anonymous auth fallback failed:', err);
    return null;
  }
}

async function hashPassword(password, salt = 'plux_salt_v1') {
  if (!password) return null;
  try {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(password + ':' + salt);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch (_) {}
  let h = 0;
  const str = password + ':' + salt;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return 'fallback_' + Math.abs(h).toString(16);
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
    if (modalCaesar) modalCaesar.hidden = true;
    if (window.LernisyRecorrido) window.LernisyRecorrido.close();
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
  localStorage.removeItem('Lernisy_nickname');
  localStorage.removeItem('Lernisy_nickname_source');
  localStorage.removeItem('Lernisy_photo');
  if (auth) {
    await auth.signOut();
    await ensureAuthSession();
  }
  updateAvatarUI(null);
  updateNickUI();
});

// ===== FOTO DE PERFIL =====
const profilePhotoInput = document.getElementById('profile-photo-input');
const btnAccountAvatar = document.getElementById('btn-account-avatar');
const btnAccountIcon = document.getElementById('btn-account-icon');

function updateAvatarUI(photoUrl, fallbackChar = 'U') {
  const raw = photoUrl || localStorage.getItem('Lernisy_photo');
  const saved = (typeof raw === 'string' && /^(https:\/\/|data:image\/)/i.test(raw.trim())) ? raw.trim() : '';
  if (saved) {
    const img1 = document.createElement('img');
    img1.src = saved;
    img1.alt = 'Avatar';
    ncAvatar.replaceChildren(img1);
    const img2 = document.createElement('img');
    img2.src = saved;
    img2.alt = 'Avatar';
    btnAccountAvatar.replaceChildren(img2);
    btnAccountAvatar.hidden = false;
    btnAccountIcon.hidden = true;
  } else {
    ncAvatar.textContent = fallbackChar;
    btnAccountAvatar.hidden = true;
    btnAccountIcon.hidden = false;
  }
}

ncAvatar.addEventListener('click', () => {
  profilePhotoInput.click();
});

function compressImageToDataUrl(file, maxSize = 220) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

profilePhotoInput.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  try {
    const dataUrl = await compressImageToDataUrl(file);
    localStorage.setItem('Lernisy_photo', dataUrl);
    updateAvatarUI(dataUrl);
    const realUser = currentUser && !currentUser.isAnonymous ? currentUser : null;
    const savedNick = localStorage.getItem('Lernisy_nickname');
    const docId = realUser ? realUser.uid : savedNick;
    if (db && docId) {
      await db.collection('lernisy_usuarios').doc(docId).set({
        photoUrl: dataUrl,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
    }
  } catch (_) {}
  profilePhotoInput.value = '';
});

// ===== NICKNAME (Crear o Importar de Plux con motor de contraseña) =====
let nickMode = 'create';
const nickSetup = document.getElementById('nick-setup');
const nickLinked = document.getElementById('nick-linked');
const nickForm = document.getElementById('nick-form');
const nickInput = document.getElementById('nick-input');
const nickHasPassWrap = document.getElementById('nick-has-pass-wrap');
const nickHasPass = document.getElementById('nick-has-pass');
const nickPassWrap = document.getElementById('nick-pass-wrap');
const nickPassInput = document.getElementById('nick-pass');
const nickHint = document.getElementById('nick-hint');
const nickSubmit = document.getElementById('nick-submit');
const nickMsg = document.getElementById('nick-msg');
const nickDisplay = document.getElementById('nick-display');
const nickBadge = document.getElementById('nick-badge');

nickHasPass.addEventListener('change', () => {
  nickPassWrap.hidden = !nickHasPass.checked;
  if (nickHasPass.checked) nickPassInput.focus();
  else nickPassInput.value = '';
});

function updateNickUI() {
  const savedNick = localStorage.getItem('Lernisy_nickname');
  const savedSource = localStorage.getItem('Lernisy_nickname_source');

  if (nickMode === 'import') {
    nickHint.textContent = t('account.nick_hint_import');
    nickSubmit.textContent = t('account.nick_import_btn');
    nickHasPassWrap.hidden = true;
  } else {
    nickHint.textContent = t('account.nick_hint_create');
    nickSubmit.textContent = t('account.nick_save');
    nickHasPassWrap.hidden = false;
    nickPassWrap.hidden = !nickHasPass.checked;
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
    accountBtnLabel.textContent = currentUser && !currentUser.isAnonymous
      ? (currentUser.displayName || currentUser.email.split('@')[0])
      : t('btn.account');
  }
}

document.querySelectorAll('[data-nick-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    nickMode = tab.dataset.nickTab;
    document.querySelectorAll('[data-nick-tab]').forEach((el) => el.classList.remove('active'));
    tab.classList.add('active');
    nickPassWrap.hidden = true;
    nickPassInput.value = '';
    showMsg(nickMsg, '');
    updateNickUI();
  });
});

nickForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showMsg(nickMsg, '');
  const clean = nickInput.value.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (clean.length < 3) {
    showMsg(nickMsg, t('account.err_nick_short'));
    return;
  }

  nickSubmit.disabled = true;
  try {
    if (!db || !auth) return;

    const realUser = currentUser && !currentUser.isAnonymous ? currentUser : null;

    if (nickMode === 'import') {
      const entered = nickPassInput.value;
      if (!realUser && !entered) {
        nickPassWrap.hidden = false;
        nickPassInput.focus();
        showMsg(nickMsg, t('account.nick_pass_required'));
        return;
      }
      if (!realUser) {
        try {
          await auth.signInWithEmailAndPassword(`${clean}@plux.local`, entered);
        } catch (authErr) {
          showMsg(nickMsg, t('account.nick_pass_wrong'));
          return;
        }
      }
      const activeUser = auth.currentUser || realUser;
      let pluxDoc = await db.collection('plux_usuarios').doc(clean).get();
      if (!pluxDoc.exists) {
        const q = await db.collection('plux_usuarios').where('nickname', '==', clean).limit(1).get();
        if (!q.empty) pluxDoc = q.docs[0];
      }

      if (!pluxDoc.exists) {
        showMsg(nickMsg, t('account.err_plux_not_found'));
        return;
      }

      const pluxData = pluxDoc.data() || {};
      const finalNick = pluxData.nickname || clean;
      const docId = activeUser ? activeUser.uid : finalNick.toLowerCase();

      await db.collection('lernisy_usuarios').doc(docId).set({
        nickname: finalNick,
        linkedPlux: true,
        pluxDocId: pluxDoc.id,
        uid: activeUser ? activeUser.uid : (pluxData.uid || null),
        email: (activeUser && !String(activeUser.email || '').endsWith('@plux.local')) ? activeUser.email : (pluxData.email || null),
        photoUrl: pluxData.photoUrl || (activeUser ? activeUser.photoURL : null),
        tema: currentTheme,
        idioma: currentLang,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });

      localStorage.setItem('Lernisy_nickname', finalNick);
      localStorage.setItem('Lernisy_nickname_source', 'plux');
      showMsg(nickMsg, t('account.ok_linked_plux'), true);
      nickInput.value = '';
      nickPassInput.value = '';
      nickPassWrap.hidden = true;
      updateNickUI();
    } else {
      const rawPass = nickPassInput.value;
      let activeUser = realUser;
      if (!activeUser) {
        if (!rawPass || rawPass.length < 8) {
          nickPassWrap.hidden = false;
          nickPassInput.focus();
          showMsg(nickMsg, t('account.nick_pass_short'));
          return;
        }
        try {
          const cred = await auth.createUserWithEmailAndPassword(`${clean}@plux.local`, rawPass);
          activeUser = cred.user;
        } catch (authErr) {
          if (authErr && authErr.code === 'auth/email-already-in-use') {
            showMsg(nickMsg, t('account.err_nick_taken'));
            return;
          }
          throw authErr;
        }
      }

      const existing = await db.collection('lernisy_usuarios').doc(clean).get();
      if (existing.exists && existing.data().uid !== activeUser.uid) {
        showMsg(nickMsg, t('account.err_nick_taken'));
        return;
      }

      const docId = activeUser ? activeUser.uid : clean;
      const payload = {
        nickname: clean,
        linkedPlux: false,
        uid: activeUser ? activeUser.uid : null,
        email: (activeUser && !String(activeUser.email || '').endsWith('@plux.local')) ? activeUser.email : null,
        tema: currentTheme,
        idioma: currentLang,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };

      await db.collection('lernisy_usuarios').doc(docId).set(payload, { merge: true });

      localStorage.setItem('Lernisy_nickname', clean);
      localStorage.setItem('Lernisy_nickname_source', 'lernisy');
      showMsg(nickMsg, t('account.ok_saved'), true);
      nickInput.value = '';
      nickPassInput.value = '';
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
  if (!db || !currentUser || currentUser.isAnonymous) return;
  try {
    await db.collection('lernisy_usuarios').doc(currentUser.uid).set({
      tema: currentTheme,
      idioma: currentLang,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (_) {}
}

window.syncRecorridoToCloud = async function (recorridoState) {
  if (!db) return;
  const realUser = currentUser && !currentUser.isAnonymous ? currentUser : null;
  const nick = localStorage.getItem('Lernisy_nickname');
  const docId = realUser ? realUser.uid : nick;
  if (!docId) return;
  try {
    await db.collection('lernisy_usuarios').doc(docId).set({
      recorrido: recorridoState,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (_) {}
};

// ===== AUTH STATE LISTENER =====
if (auth) {
  auth.onAuthStateChanged(async (user) => {
    currentUser = user;
    if (user && !user.isAnonymous) {
      ncAuthPanel.hidden = true;
      ncLogged.hidden = false;
      ncUserName.textContent = user.displayName || user.email.split('@')[0];
      ncUserEmail.textContent = user.email || '';
      const ch = (user.displayName || user.email || 'U')[0].toUpperCase();
      updateAvatarUI(user.photoURL || localStorage.getItem('Lernisy_photo'), ch);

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
            if (data.photoUrl) {
              localStorage.setItem('Lernisy_photo', data.photoUrl);
              updateAvatarUI(data.photoUrl, ch);
            }
            if (data.tema) applyTheme(data.tema);
            if (data.idioma && window.LERNISY_I18N[data.idioma]) applyLanguage(data.idioma);
            if (data.recorrido && window.LernisyRecorrido) window.LernisyRecorrido.hydrateFromCloud(data.recorrido);
          } else {
            const pluxSnap = await db.collection('plux_usuarios').doc(user.uid).get();
            if (pluxSnap.exists && pluxSnap.data().nickname) {
              const pData = pluxSnap.data();
              const pNick = pData.nickname;
              const photo = pData.photoUrl || user.photoURL || null;
              await db.collection('lernisy_usuarios').doc(user.uid).set({
                nickname: pNick,
                linkedPlux: true,
                pluxDocId: pluxSnap.id,
                uid: user.uid,
                email: user.email,
                photoUrl: photo,
                tema: currentTheme,
                idioma: currentLang,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
              }, { merge: true });
              localStorage.setItem('Lernisy_nickname', pNick);
              localStorage.setItem('Lernisy_nickname_source', 'plux');
              if (photo) {
                localStorage.setItem('Lernisy_photo', photo);
                updateAvatarUI(photo, ch);
              }
            }
          }
        } catch (_) {}
      }
    } else {
      ncAuthPanel.hidden = false;
      ncLogged.hidden = true;
      updateAvatarUI(localStorage.getItem('Lernisy_photo'), 'U');
    }
    updateNickUI();
  });
}

// ===== CAESAR (Profesor de IA - Motor estilo Pluxy) =====
const CAESAR_WORKER_URL = 'https://caesar.nibecarcofeben.com/';
const modalCaesar = document.getElementById('modal-caesar');
const btnCaesar = document.getElementById('btn-caesar');
const closeCaesar = document.getElementById('close-caesar');
const caesarMessages = document.getElementById('caesar-messages');
const caesarForm = document.getElementById('caesar-form');
const caesarInput = document.getElementById('caesar-input');
let caesarHistory = [];

btnCaesar.addEventListener('click', () => {
  closeAllDropdowns();
  modalCaesar.hidden = false;
  caesarInput.focus();
});

closeCaesar.addEventListener('click', () => { modalCaesar.hidden = true; });
modalCaesar.addEventListener('click', (e) => {
  if (e.target === modalCaesar) modalCaesar.hidden = true;
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMarkdown(md) {
  const codeBlocks = [];
  let text = escapeHtml(md).replace(/```[\w-]*\n([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${code.trimEnd()}</code></pre>`);
    return `\u0000CODE${idx}\u0000`;
  });

  const inline = (s) => s
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');

  const lines = text.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Tabla Markdown
    if (line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|[\s:-]+\|/.test(lines[i + 1])) {
      const headers = line.trim().replace(/^\|+|\|+$/g, '').split('|').map((c) => `<th>${inline(c.trim())}</th>`).join('');
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\|+|\|+$/g, '').split('|').map((c) => `<td>${inline(c.trim())}</td>`).join('');
        rows.push(`<tr>${cells}</tr>`);
        i++;
      }
      out.push(`<table><thead><tr>${headers}</tr></thead><tbody>${rows.join('')}</tbody></table>`);
      continue;
    }

    if (/^###\s+/.test(line)) { out.push(`<h3>${inline(line.replace(/^###\s+/, ''))}</h3>`); i++; continue; }
    if (/^##\s+/.test(line)) { out.push(`<h2>${inline(line.replace(/^##\s+/, ''))}</h2>`); i++; continue; }
    if (/^#\s+/.test(line)) { out.push(`<h1>${inline(line.replace(/^#\s+/, ''))}</h1>`); i++; continue; }
    if (/^---+$/.test(line.trim())) { out.push('<hr>'); i++; continue; }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(`<li>${inline(lines[i].replace(/^\s*[-*]\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${inline(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    if (!line.trim()) { i++; continue; }
    out.push(`<p>${inline(line)}</p>`);
    i++;
  }

  return out.join('').replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeBlocks[Number(idx)]);
}

function appendCaesarMsg(role, text, id) {
  const row = document.createElement('div');
  row.className = 'caesar-msg ' + role;
  if (id) row.id = id;
  if (role.startsWith('ai')) {
    const img = document.createElement('img');
    img.src = 'Teacher.png';
    img.alt = 'Caesar';
    row.appendChild(img);
  }
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  if (role === 'ai') {
    bubble.innerHTML = renderMarkdown(text);
  } else {
    bubble.textContent = text;
  }
  row.appendChild(bubble);
  caesarMessages.appendChild(row);
  caesarMessages.scrollTop = caesarMessages.scrollHeight;
  return row;
}

function executeCaesarActions(text) {
  const actionRegex = /\[ACCION:([^\]]+)\]/gi;
  let clean = text;
  let match;
  while ((match = actionRegex.exec(text)) !== null) {
    const parts = match[1].split(':');
    const cmd = (parts[0] || '').trim().toUpperCase();
    const arg = parts.slice(1).join(':').trim();
    if (cmd === 'ABRIR_RECORRIDO' && window.LernisyRecorrido) {
      window.LernisyRecorrido.open();
    } else if (cmd === 'ABRIR_ANO' && window.LernisyRecorrido) {
      const [stageId, yearId] = arg.split('|');
      window.LernisyRecorrido.open({ stageId, yearId, subjectId: null });
    } else if (cmd === 'ABRIR_MATERIA' && window.LernisyRecorrido) {
      const [stageId, yearId, subjectId] = arg.split('|');
      window.LernisyRecorrido.open({ stageId, yearId, subjectId });
    } else if (cmd === 'ABRIR_CUENTA') {
      openAccountModal();
    } else if (cmd === 'CAMBIAR_TEMA' && arg) {
      applyTheme(arg.toLowerCase());
    }
  }
  return clean.replace(actionRegex, '').trim();
}

async function sendToCaesar(text) {
  const clean = text.trim();
  if (!clean) return;
  caesarInput.value = '';
  appendCaesarMsg('user', clean);
  caesarHistory.push({ role: 'user', content: clean });

  const typingId = 'caesar-typing-' + Date.now();
  appendCaesarMsg('ai typing', t('caesar.thinking'), typingId);

  const nick = localStorage.getItem('Lernisy_nickname');
  const realName = currentUser && !currentUser.isAnonymous ? (currentUser.displayName || currentUser.email) : null;
  const userLabel = nick ? `@${nick}` : (realName || 'Estudiante');
  const progressInfo = window.LernisyRecorrido ? window.LernisyRecorrido.getProgressSummary() : '';
  const curriculumMap = window.LernisyRecorrido ? window.LernisyRecorrido.getCurriculumOverview() : '';

  const systemPrompt = `Eres Caesar, el profesor de IA agéntico de Lernisy (plataforma educativa de Nibecar Cofeben).
Tu plataforma hermana en Nibecar Cofeben es Plux (plataforma de viajes), cuyo asistente ahora se llama Newbery (antes se llamaba Pluxy).
Usuario actual: ${userLabel}. Idioma activo: ${currentLang}.
Progreso en Recorrido escolar: ${progressInfo}
Mapa del currículo (nivel: materia(lecciones)): ${curriculumMap}

Sos agéntico: podés guiar al estudiante y ejecutar acciones reales en la app incluyendo estos comandos al final de tu respuesta cuando corresponda:
- [ACCION:ABRIR_RECORRIDO] -> Abre el módulo Recorrido escolar.
- [ACCION:ABRIR_ANO:primaria|p1] o [ACCION:ABRIR_ANO:secundaria|s3] -> Abre un año escolar específico.
- [ACCION:ABRIR_MATERIA:secundaria|s3|matematica] -> Abre una materia específica de un año.
- [ACCION:ABRIR_CUENTA] -> Abre el panel de Cuenta.
- [ACCION:CAMBIAR_TEMA:tema] -> Cambia el tema (claro, oscuro, abrasante, esmeralda, grid, starship, minecraft, ares).`;

  try {
    const res = await fetch(CAESAR_WORKER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'system', content: systemPrompt }, ...caesarHistory.slice(-10)]
      })
    });
    const raw = await res.text();
    let reply = raw;
    try {
      const data = JSON.parse(raw);
      reply = data.text || data.reply || data.response || data.content || data.choices?.[0]?.message?.content || raw;
    } catch (_) {}

    const visibleReply = executeCaesarActions(reply || '...');
    document.getElementById(typingId)?.remove();
    appendCaesarMsg('ai', visibleReply || 'Listo.');
    caesarHistory.push({ role: 'assistant', content: visibleReply });
  } catch (err) {
    document.getElementById(typingId)?.remove();
    appendCaesarMsg('ai', 'Error de conexión con Caesar: ' + (err.message || ''));
  }
}

window.askCaesarAbout = function (promptText) {
  modalCaesar.hidden = false;
  sendToCaesar(promptText);
};

caesarForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendToCaesar(caesarInput.value);
});

const quickPrompts = {
  explain: 'Explicame un tema paso a paso con ejemplos claros.',
  quiz: 'Armame un quiz rápido de 3 preguntas para practicar.',
  summary: 'Ayudame a resumir un tema de estudio.',
  code: 'Quiero practicar programación, dame un ejercicio guiado.',
  lang: 'Quiero practicar un idioma con vos.'
};

document.querySelectorAll('.quick-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const key = chip.dataset.quick;
    if (quickPrompts[key]) sendToCaesar(quickPrompts[key]);
  });
});

document.querySelectorAll('[data-open-subject]').forEach((pill) => {
  pill.addEventListener('click', () => {
    const [stageId, yearId, subjectId] = pill.dataset.openSubject.split('|');
    if (window.LernisyRecorrido) {
      window.LernisyRecorrido.open({ stageId, yearId, subjectId });
    }
  });
});

document.querySelectorAll('[data-caesar-topic]').forEach((pill) => {
  pill.addEventListener('click', () => {
    if (typeof window.askCaesarAbout === 'function') {
      window.askCaesarAbout(pill.dataset.caesarTopic);
    }
  });
});

// Init
applyTheme(currentTheme);
applyLanguage(currentLang);
updateAvatarUI(localStorage.getItem('Lernisy_photo'));
