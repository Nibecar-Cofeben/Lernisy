(function () {
  const STORAGE_KEY = 'Lernisy_recorrido_v2';

  const ICONS = {
    math: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/><line x1="10" y1="4" x2="8" y2="20"/><line x1="16" y1="4" x2="14" y2="20"/></svg>',
    lang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    science: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/></svg>',
    history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
    geo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    english: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l6 6"/><path d="M4 14l6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="M22 22l-5-10-5 10"/><path d="M14 18h6"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    civic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    art: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="12" cy="14" r="1"/></svg>',
    econ: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>'
  };

  function makePrimarySubjects(grade) {
    const base = [
      { id: 'matematica', name: 'Matemática', icon: 'math', tone: 1, units: ['Numeración y operaciones', 'Geometría y medida', 'Resolución de problemas'] },
      { id: 'lengua', name: 'Prácticas del Lenguaje', icon: 'lang', tone: 2, units: ['Lectura y comprensión', 'Escritura y ortografía', 'Gramática'] },
      { id: 'naturales', name: 'Ciencias Naturales', icon: 'science', tone: 6, units: ['Seres vivos y ecosistemas', 'Materiales y energía', 'La Tierra y el universo'] },
      { id: 'sociales', name: 'Ciencias Sociales', icon: 'geo', tone: 3, units: ['Sociedades y territorios', 'Historia y memoria', 'Organización ciudadana'] },
      { id: 'ingles', name: 'Inglés', icon: 'english', tone: 5, units: ['Vocabulario base', 'Lectura y escucha', 'Expresión cotidiana'] },
      { id: 'digital', name: 'Educación Digital', icon: 'code', tone: 4, units: ['Pensamiento computacional', 'Herramientas digitales', 'Ciudadanía digital'] },
      { id: 'arte', name: 'Arte y Música', icon: 'art', tone: 2, units: ['Lenguaje visual', 'Ritmo y sonido', 'Expresión creativa'] }
    ];
    if (grade >= 5) {
      base.push({ id: 'ciudadania', name: 'Formación Ética y Ciudadana', icon: 'civic', tone: 1, units: ['Derechos y normas', 'Convivencia democrática', 'Participación'] });
    }
    return base;
  }

  function makeSecondarySubjects(year) {
    const list = [
      { id: 'matematica', name: 'Matemática', icon: 'math', tone: 1, units: year <= 2 ? ['Números enteros y racionales', 'Álgebra inicial', 'Geometría y estadística'] : ['Funciones y ecuaciones', 'Trigonometría y matrices', 'Probabilidad y análisis'] },
      { id: 'lengua', name: 'Lengua y Literatura', icon: 'lang', tone: 2, units: ['Análisis de textos', 'Géneros literarios', 'Producción y argumentación'] },
      { id: 'historia', name: 'Historia', icon: 'history', tone: 3, units: year <= 2 ? ['Edad Antigua y Media', 'Modernidad y revoluciones', 'América colonial'] : ['Siglo XIX y XX', 'Historia argentina y latinoamericana', 'Mundo contemporáneo'] },
      { id: 'geografia', name: 'Geografía', icon: 'geo', tone: 6, units: ['Espacio geográfico y mapas', 'Ambiente y recursos', 'Población y economía global'] },
      { id: 'biologia', name: 'Biología', icon: 'science', tone: 6, units: year <= 3 ? ['Célula y organismos', 'Ecosistemas y evolución', 'Cuerpo humano'] : ['Genética y herencia', 'Biotecnología', 'Salud y metabolismo'] },
      { id: 'ingles', name: 'Inglés', icon: 'english', tone: 5, units: ['Gramática aplicada', 'Comprensión lectora', 'Comunicación y redacción'] },
      { id: 'informatica', name: 'Informática y Programación', icon: 'code', tone: 4, units: ['Algoritmos y estructuras', 'Desarrollo web y datos', 'Seguridad y proyectos'] }
    ];

    if (year <= 2) {
      list.push({ id: 'fisicoquimica', name: 'Fisicoquímica', icon: 'science', tone: 4, units: ['Propiedades de la materia', 'Fuerzas y movimiento', 'Energía y electricidad'] });
      list.push({ id: 'ciudadania', name: 'Construcción de Ciudadanía', icon: 'civic', tone: 3, units: ['Identidad y derechos', 'Estado y Constitución', 'Proyectos comunitarios'] });
    } else {
      list.push({ id: 'fisica', name: 'Física', icon: 'science', tone: 4, units: ['Cinemática y dinámica', 'Trabajo, energía y ondas', 'Electromagnetismo'] });
      list.push({ id: 'quimica', name: 'Química', icon: 'science', tone: 5, units: ['Tabla periódica y enlaces', 'Reacciones y estequiometría', 'Química orgánica'] });
    }

    if (year >= 4) {
      list.push({ id: 'economia', name: 'Economía y Gestión', icon: 'econ', tone: 3, units: ['Micro y macroeconomía', 'Finanzas personales', 'Emprendimiento'] });
    }
    if (year >= 5) {
      list.push({ id: 'filosofia', name: 'Filosofía y Pensamiento Crítico', icon: 'civic', tone: 2, units: ['Lógica y argumentación', 'Ética y conocimiento', 'Filosofía contemporánea'] });
    }
    return list;
  }

  const STAGES = [
    {
      id: 'primaria',
      name: 'Primaria',
      years: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
        id: `p${n}`,
        label: `${n}° Grado`,
        subjects: makePrimarySubjects(n)
      }))
    },
    {
      id: 'secundaria',
      name: 'Secundaria',
      years: [1, 2, 3, 4, 5, 6].map((n) => ({
        id: `s${n}`,
        label: `${n}° Año`,
        subjects: makeSecondarySubjects(n)
      }))
    }
  ];

  let state = {
    stageId: 'secundaria',
    yearId: 's1',
    subjectId: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.stageId) state = { ...state, ...parsed, subjectId: null };
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stageId: state.stageId,
        yearId: state.yearId
      }));
      if (typeof window.syncRecorridoToCloud === 'function') {
        window.syncRecorridoToCloud({ stageId: state.stageId, yearId: state.yearId });
      }
    } catch (_) {}
  }

  function getStage(id) {
    return STAGES.find((s) => s.id === id) || STAGES[1];
  }

  function getYear(stage, yearId) {
    return stage.years.find((y) => y.id === yearId) || stage.years[0];
  }

  function render() {
    const root = document.getElementById('recorrido-content');
    if (!root) return;

    const stage = getStage(state.stageId);
    const year = getYear(stage, state.yearId);
    const subject = state.subjectId ? year.subjects.find((s) => s.id === state.subjectId) : null;

    if (subject) {
      root.innerHTML = `
        <div class="rec-sub-header">
          <button type="button" class="rec-crumb-btn" id="rec-back-year">← ${stage.name} · ${year.label}</button>
        </div>
        <div class="rec-subject-hero tone-slot-${subject.tone}">
          <div class="rec-hero-icon">${ICONS[subject.icon] || ICONS.lang}</div>
          <div class="rec-hero-meta">
            <span class="rec-kicker">${stage.name} · ${year.label}</span>
            <h2>${subject.name}</h2>
          </div>
          <button type="button" class="rec-caesar-btn" id="rec-ask-caesar">Estudiar con Caesar</button>
        </div>
        <div class="rec-units-grid">
          ${subject.units.map((u, i) => `
            <div class="rec-unit-card">
              <div class="rec-unit-top">
                <span class="rec-unit-num">Unidad ${i + 1}</span>
                <span class="rec-unit-status">Próximamente</span>
              </div>
              <strong>${u}</strong>
              <p>Las clases y actividades interactivas de esta unidad se habilitarán pronto.</p>
            </div>
          `).join('')}
        </div>
      `;

      document.getElementById('rec-back-year').addEventListener('click', () => {
        state.subjectId = null;
        render();
      });

      document.getElementById('rec-ask-caesar').addEventListener('click', () => {
        if (typeof window.askCaesarAbout === 'function') {
          window.askCaesarAbout(`Estoy viendo la materia ${subject.name} de ${year.label} (${stage.name}). ¿Por qué unidad me recomendás empezar y cómo la encaramos?`);
        }
      });
      return;
    }

    root.innerHTML = `
      <div class="rec-controls">
        <div class="rec-stage-tabs" role="tablist">
          ${STAGES.map((st) => `
            <button type="button" class="rec-stage-tab ${st.id === stage.id ? 'active' : ''}" data-stage="${st.id}">
              ${st.name}
            </button>
          `).join('')}
        </div>

        <div class="rec-year-bar" role="tablist" aria-label="Año escolar">
          ${stage.years.map((yr) => `
            <button type="button" class="rec-year-btn ${yr.id === year.id ? 'active' : ''}" data-year="${yr.id}">
              ${yr.label}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="rec-section-head">
        <h2>${stage.name} · ${year.label}</h2>
        <span>${year.subjects.length} materias</span>
      </div>

      <div class="rec-subjects-grid">
        ${year.subjects.map((sub) => `
          <button type="button" class="rec-subject-tile tone-slot-${sub.tone}" data-sub="${sub.id}">
            <div class="rec-tile-top">
              <span class="rec-tile-icon">${ICONS[sub.icon] || ICONS.lang}</span>
              <span class="arrow" aria-hidden="true">→</span>
            </div>
            <strong>${sub.name}</strong>
            <span class="rec-tile-meta">${sub.units.length} unidades planificadas</span>
          </button>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextStage = getStage(btn.dataset.stage);
        state.stageId = nextStage.id;
        state.yearId = nextStage.years[0].id;
        state.subjectId = null;
        saveState();
        render();
      });
    });

    root.querySelectorAll('[data-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.yearId = btn.dataset.year;
        state.subjectId = null;
        saveState();
        render();
      });
    });

    root.querySelectorAll('[data-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.subjectId = btn.dataset.sub;
        render();
      });
    });
  }

  function open(opts = {}) {
    const view = document.getElementById('view-recorrido');
    const hub = document.getElementById('hub-shell');
    if (!view || !hub) return;

    if (opts.stageId) {
      const st = getStage(opts.stageId);
      state.stageId = st.id;
      state.yearId = opts.yearId || st.years[0].id;
    } else if (opts.yearId) {
      state.yearId = opts.yearId;
    }
    if (opts.subjectId !== undefined) state.subjectId = opts.subjectId;

    hub.hidden = true;
    view.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  function close() {
    const view = document.getElementById('view-recorrido');
    const hub = document.getElementById('hub-shell');
    if (view) view.hidden = true;
    if (hub) hub.hidden = false;
  }

  function hydrateFromCloud(cloudState) {
    if (!cloudState || typeof cloudState !== 'object') return;
    if (cloudState.stageId) state.stageId = cloudState.stageId;
    if (cloudState.yearId) state.yearId = cloudState.yearId;
  }

  function getProgressSummary() {
    const stage = getStage(state.stageId);
    const year = getYear(stage, state.yearId);
    return `Etapa seleccionada: ${stage.name}, ${year.label}. Materias disponibles: ${year.subjects.map((s) => s.name).join(', ')}.`;
  }

  loadState();

  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('a[href="#recorrido"]');
    const backBtn = document.getElementById('btn-recorrido-home');
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        open();
      });
    }
    if (backBtn) backBtn.addEventListener('click', close);
  });

  window.LernisyRecorrido = {
    open,
    close,
    hydrateFromCloud,
    getProgressSummary,
    getCurriculumOverview: () => STAGES.map((st) => `${st.id}(${st.years.map((y) => y.id).join(',')})`).join(' | ')
  };
})();
