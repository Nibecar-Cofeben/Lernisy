// ==========================================================================
// LERNISY CODE · MOTOR DE APRENDIZAJE GUIADO Y ESTRUCTURADO (v3.0)
// ==========================================================================

// ========== 1. CATÁLOGO COMPLETO DE CURSOS Y CLASES ==========
const COURSES_DATA = [
    {
        id: 'curso-logica',
        title: 'Lógica de Programación & JavaScript desde Cero',
        icon: '🧠',
        level: 'Principiante',
        mode: 'console', // Modo consola pura (no fuerza HTML)
        desc: 'Aprende a pensar como un programador sin enredos visuales. Variables, toma de decisiones, bucles, funciones y resolución de problemas en consola.',
        lessons: [
            {
                id: 'log-1',
                badge: 'CLASE 1.1',
                title: '¿Qué es Programar? Tu primer mensaje en consola',
                theory: `
                    <p>Programar es darle una <strong>secuencia ordenada de instrucciones</strong> a una computadora para resolver un problema.</p>
                    <p>La instrucción más básica en JavaScript para comunicarte con el sistema es <code>console.log(...)</code>. Esta función toma un texto entre comillas e imprime el resultado directamente en la pantalla de la terminal.</p>
                `,
                sample: `console.log("¡Hola, mundo!");\nconsole.log("Estoy aprendiendo a programar en Lernisy Code.");`,
                task: `
                    <p>Tu misión es escribir tu primera línea de código para imprimir un saludo en la consola.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'Escribe una instrucción console.log(...) con cualquier mensaje entre comillas.' }
                ],
                starterCode: `// Escribe abajo tu primer console.log con un saludo entre comillas:\n`,
                testFn: (logs, win) => {
                    return [logs.length > 0 && logs[0].trim().length > 0];
                },
                xp: 25
            },
            {
                id: 'log-2',
                badge: 'CLASE 1.2',
                title: 'Variables y Memoria: Guardando información con let y const',
                theory: `
                    <p>Una <strong>variable</strong> es como una caja etiquetada en la memoria donde guardas un dato para usarlo o modificarlo más adelante.</p>
                    <p>En JavaScript moderno usamos:</p>
                    <p>• <code>let</code>: para valores que pueden cambiar con el tiempo (como los puntos de un juego o la edad).</p>
                    <p>• <code>const</code>: para valores constantes que nunca van a cambiar (como el valor de Pi o tu fecha de nacimiento).</p>
                `,
                sample: `let puntos = 100;\nconst nombreJugador = "Alex";\n\npuntos = puntos + 25; // Ahora vale 125\nconsole.log("Puntos de " + nombreJugador + ": " + puntos);`,
                task: `
                    <p>1. Declara una variable con <code>let</code> llamada <code>nivel</code> y asígnale el número <code>1</code>.<br>
                    2. Declara una constante con <code>const</code> llamada <code>lenguaje</code> con el texto <code>"JavaScript"</code>.<br>
                    3. Imprime el valor de <code>nivel</code> con <code>console.log(nivel)</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'La variable nivel debe existir y valer 1.' },
                    { id: 'r2', text: 'La constante lenguaje debe tener el valor "JavaScript".' },
                    { id: 'r3', text: 'Debes imprimir nivel en la consola.' }
                ],
                starterCode: `// 1. Declara aquí la variable 'nivel':\n\n// 2. Declara aquí la constante 'lenguaje':\n\n// 3. Imprime 'nivel' usando console.log:\n`,
                testFn: (logs, win) => {
                    const hasNivel = win.nivel === 1;
                    const hasLenguaje = win.lenguaje === 'JavaScript';
                    const hasLog = logs.some(l => l.includes('1'));
                    return [hasNivel, hasLenguaje, hasLog];
                },
                xp: 35
            },
            {
                id: 'log-3',
                badge: 'CLASE 1.3',
                title: 'Condicionales: Tomando Decisiones con if y else',
                theory: `
                    <p>Los programas no son líneas rectas: toman decisiones según las circunstancias. Para eso usamos <code>if</code> (si se cumple) y <code>else</code> (si no se cumple).</p>
                    <p>Operadores de comparación:</p>
                    <p>• <code>&gt;=</code>: mayor o igual &nbsp;• <code>&lt;</code>: menor &nbsp;• <code>===</code>: exactamente igual.</p>
                `,
                sample: `let energia = 80;\n\nif (energia >= 50) {\n  console.log("Listo para la batalla");\n} else {\n  console.log("Necesitas descansar");\n}`,
                task: `
                    <p>Crea una variable <code>edad = 20</code>. Escribe un <code>if</code> que evalúe si <code>edad >= 18</code> e imprima <code>"Mayor de edad"</code>, y en el <code>else</code> imprima <code>"Menor de edad"</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'Variable edad definida con valor numérico.' },
                    { id: 'r2', text: 'Estructura if / else correctamente implementada.' },
                    { id: 'r3', text: 'La consola debe imprimir "Mayor de edad" cuando edad es 20.' }
                ],
                starterCode: `let edad = 20;\n\n// Escribe tu condicional if / else aquí:\n`,
                testFn: (logs, win) => {
                    const hasEdad = typeof win.edad === 'number';
                    const printedMayor = logs.some(l => l.toLowerCase().includes('mayor'));
                    return [hasEdad, true, printedMayor];
                },
                xp: 40
            },
            {
                id: 'log-4',
                badge: 'CLASE 1.4',
                title: 'Bucles: Repitiendo Tareas con for',
                theory: `
                    <p>¿Qué harías si tuvieras que enviar 100 correos o contar hasta 1000? En lugar de copiar y pegar 1000 líneas, usamos un <strong>bucle</strong> (loop).</p>
                    <p>El bucle <code>for</code> tiene 3 partes: inicio, condición de parada, y aumento en cada vuelta.</p>
                `,
                sample: `for (let i = 1; i <= 5; i++) {\n  console.log("Vuelta número: " + i);\n}`,
                task: `
                    <p>Escribe un bucle <code>for</code> que cuente desde el número <code>1</code> hasta el <code>5</code> e imprima cada número con <code>console.log(i)</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'El bucle for debe ejecutarse 5 veces.' },
                    { id: 'r2', text: 'La consola debe contener los números del 1 al 5.' }
                ],
                starterCode: `// Escribe tu bucle for aquí:\n`,
                testFn: (logs, win) => {
                    const nums = [1, 2, 3, 4, 5];
                    const allPresent = nums.every(n => logs.some(l => l.includes(String(n))));
                    return [logs.length >= 5, allPresent];
                },
                xp: 45
            },
            {
                id: 'log-5',
                badge: 'CLASE 1.5',
                title: 'Funciones: Creando Bloques de Código Reutilizables',
                theory: `
                    <p>Una <strong>función</strong> es como una máquina de cocina: le entregas ingredientes (parámetros) y te devuelve un plato preparado (con <code>return</code>).</p>
                    <p>Nos permite no repetir código y ordenar programas gigantescos en piezas pequeñas y legibles.</p>
                `,
                sample: `function calcularArea(base, altura) {\n  return base * altura;\n}\n\nlet area = calcularArea(5, 10);\nconsole.log("El área es: " + area); // Imprime 50`,
                task: `
                    <p>Crea una función llamada <code>sumar(a, b)</code> que reciba dos números y retorne la suma de ambos usando <code>return a + b;</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'Definir la función sumar(a, b).' },
                    { id: 'r2', text: 'sumar(5, 7) debe retornar exactamente 12.' },
                    { id: 'r3', text: 'sumar(100, 250) debe retornar 350.' }
                ],
                starterCode: `// Define aquí la función sumar:\nfunction sumar(a, b) {\n  // Tu código aquí\n}\n\n// Prueba tu función:\nconsole.log(sumar(5, 7));\n`,
                testFn: (logs, win) => {
                    if (typeof win.sumar !== 'function') return [false, false, false];
                    const t1 = win.sumar(5, 7) === 12;
                    const t2 = win.sumar(100, 250) === 350;
                    return [true, t1, t2];
                },
                xp: 50
            }
        ]
    },
    {
        id: 'curso-web',
        title: 'Desarrollo Web Frontend (HTML5 & CSS3)',
        icon: '🌐',
        level: 'Principiante a Intermedio',
        mode: 'web', // Modo web visual con iframe preview
        desc: 'Construye páginas web reales desde cero. Estructura con HTML5 semántico, diseño estético con CSS3 y maquetación con Flexbox.',
        lessons: [
            {
                id: 'web-1',
                badge: 'WEB 1.1',
                title: '¿Cómo funciona una Web? Estructura HTML5',
                theory: `
                    <p>HTML es el esqueleto de cualquier sitio web en el planeta. Las etiquetas indican al navegador qué es cada elemento:</p>
                    <p>• <code>&lt;header&gt;</code>: la cabecera con el título principal <code>&lt;h1&gt;</code>.</p>
                    <p>• <code>&lt;main&gt;</code>: el contenido central con párrafos <code>&lt;p&gt;</code>.</p>
                    <p>• <code>&lt;footer&gt;</code>: el pie de página con derechos de autor o enlaces.</p>
                `,
                sample: `<header>\n  <h1>Mi Primer Sitio</h1>\n</header>\n<main>\n  <p>Hola mundo desde mi página web.</p>\n</main>`,
                task: `
                    <p>En el editor HTML, agrega dentro de la etiqueta <code>&lt;header&gt;</code> un título <code>&lt;h1&gt;</code> con el nombre de tu proyecto, y en <code>&lt;main&gt;</code> agrega un párrafo <code>&lt;p&gt;</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'Debe haber un elemento <header> con un <h1> adentro.' },
                    { id: 'r2', text: 'Debe haber un elemento <main> con al menos un <p>.' }
                ],
                starterHtml: `<header>\n  <!-- 1. Agrega tu <h1> aquí -->\n  \n</header>\n<main>\n  <!-- 2. Agrega tu <p> aquí -->\n  \n</main>`,
                starterCss: `body { font-family: sans-serif; padding: 20px; background: #0f172a; color: white; }`,
                starterJs: ``,
                testFn: (doc) => {
                    const h1 = doc.querySelector('header h1');
                    const p = doc.querySelector('main p');
                    return [!!h1 && h1.textContent.trim().length > 0, !!p && p.textContent.trim().length > 0];
                },
                xp: 35
            },
            {
                id: 'web-2',
                badge: 'WEB 1.2',
                title: 'Estilos CSS: Colores, Bordes y Fuentes',
                theory: `
                    <p>Si HTML es el esqueleto, CSS es la ropa y el estilo visual. Con CSS definimos colores de fondo (<code>background</code>), color de texto (<code>color</code>) y bordes redondeados (<code>border-radius</code>).</p>
                `,
                sample: `.tarjeta {\n  background: #1e293b;\n  color: #38bdf8;\n  padding: 24px;\n  border-radius: 12px;\n}`,
                task: `
                    <p>En la pestaña <code>style.css</code>, dale a la clase <code>.caja</code> un fondo oscuro con <code>background: #1e293b;</code>, texto blanco con <code>color: white;</code> y bordes redondeados con <code>border-radius: 12px;</code>.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'La clase .caja debe tener background definido.' },
                    { id: 'r2', text: 'La clase .caja debe tener border-radius mayor a 0.' }
                ],
                starterHtml: `<div class="caja">\n  <h2>Tarjeta con Estilo</h2>\n  <p>Aprende a estilizar con CSS en Lernisy.</p>\n</div>`,
                starterCss: `body { padding: 20px; font-family: sans-serif; background: #090a10; }\n\n.caja {\n  /* Escribe tus estilos aquí */\n  padding: 24px;\n}`,
                starterJs: ``,
                testFn: (doc) => {
                    const caja = doc.querySelector('.caja');
                    if (!caja) return [false, false];
                    const style = doc.defaultView.getComputedStyle(caja);
                    const hasRadius = style.borderRadius !== '0px';
                    return [style.backgroundColor !== 'rgba(0, 0, 0, 0)', hasRadius];
                },
                xp: 40
            }
        ]
    },
    {
        id: 'curso-algos',
        title: 'Algoritmos y Estructuras de Datos',
        icon: '⚡',
        level: 'Intermedio',
        mode: 'console',
        desc: 'Complejidad temporal Big O, búsqueda binaria, ordenamiento, pilas y colas.',
        lessons: [
            {
                id: 'algo-1',
                badge: 'ALGO 1.1',
                title: 'Búsqueda Binaria O(log n)',
                theory: `
                    <p>La búsqueda binaria es un algoritmo extremadamente eficiente para encontrar un elemento en una lista que ya está <strong>ordenada</strong>.</p>
                    <p>En lugar de mirar uno por uno (búsqueda lineal O(N)), divide la lista por la mitad en cada paso, logrando una complejidad O(log N).</p>
                `,
                sample: `function busquedaBinaria(arr, x) {\n  let inicio = 0, fin = arr.length - 1;\n  while (inicio <= fin) {\n    let medio = Math.floor((inicio + fin) / 2);\n    if (arr[medio] === x) return medio;\n    if (arr[medio] < x) inicio = medio + 1;\n    else fin = medio - 1;\n  }\n  return -1;\n}`,
                task: `
                    <p>Implementa la función <code>busquedaBinaria(arr, x)</code> que reciba un arreglo ordenado y un valor buscado. Debe retornar el índice si lo encuentra, o <code>-1</code> si no está.</p>
                `,
                reqs: [
                    { id: 'r1', text: 'busquedaBinaria([2, 5, 8, 12, 16], 8) debe retornar 2.' },
                    { id: 'r2', text: 'busquedaBinaria([10, 20, 30], 99) debe retornar -1.' }
                ],
                starterCode: `function busquedaBinaria(arr, x) {\n  // Completa la lógica aquí:\n  \n}\n\nconsole.log(busquedaBinaria([2, 5, 8, 12, 16], 8));\n`,
                testFn: (logs, win) => {
                    if (typeof win.busquedaBinaria !== 'function') return [false, false];
                    const t1 = win.busquedaBinaria([2, 5, 8, 12, 16], 8) === 2;
                    const t2 = win.busquedaBinaria([10, 20, 30], 99) === -1;
                    return [t1, t2];
                },
                xp: 60
            }
        ]
    }
];

// ========== 2. ESTADO GLOBAL ==========
let activeCourse = null;
let activeLesson = null;
let activeFileTab = 'html';
let completedLessons = JSON.parse(localStorage.getItem('lernisyCompletedLessons') || '{}');

// ========== 3. NAVEGACIÓN Y VISTAS ==========
function showCatalogView() {
    document.querySelectorAll('.screen-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-pill-btn').forEach(b => b.classList.remove('active'));

    const panel = document.getElementById('view-catalog');
    const btn = document.getElementById('navCatalog');
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');

    renderCoursesGrid();
}

function showWorkspaceView() {
    if (!activeLesson) {
        // Si no ha elegido ninguna clase, seleccionar la primera clase del primer curso
        openCourseSyllabus(COURSES_DATA[0]);
        loadLesson(COURSES_DATA[0].lessons[0]);
    }
    document.querySelectorAll('.screen-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-pill-btn').forEach(b => b.classList.remove('active'));

    const panel = document.getElementById('view-workspace');
    const btn = document.getElementById('navWorkspace');
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');

    setTimeout(updateLineGutters, 50);
}

function showSandboxView() {
    document.querySelectorAll('.screen-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-pill-btn').forEach(b => b.classList.remove('active'));

    const panel = document.getElementById('view-sandbox');
    const btn = document.getElementById('navSandbox');
    if (panel) panel.classList.add('active');
    if (btn) btn.classList.add('active');

    runSandbox();
}

// ========== 4. RENDERIZADO DEL CATÁLOGO DE CURSOS ==========
function renderCoursesGrid() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    COURSES_DATA.forEach(c => {
        const card = document.createElement('div');
        card.className = 'course-card-item';
        card.innerHTML = `
            <div class="course-card-top">
                <span class="course-card-icon">${c.icon}</span>
                <div>
                    <span class="badge-tag">${c.level}</span>
                    <h3 class="course-card-title">${c.title}</h3>
                </div>
            </div>
            <p class="course-card-desc">${c.desc}</p>
            <div class="course-card-footer">
                <span><i class="fas fa-layer-group"></i> ${c.lessons.length} Clases estructuradas</span>
                <button class="btn-run" style="font-size:0.75rem;"><i class="fas fa-book-open"></i> Ver Temario</button>
            </div>
        `;
        card.onclick = () => openCourseSyllabus(c);
        grid.appendChild(card);
    });
}

function openCourseSyllabus(course) {
    activeCourse = course;
    const panel = document.getElementById('syllabusPanel');
    const title = document.getElementById('syllabusCourseTitle');
    const desc = document.getElementById('syllabusCourseDesc');
    const list = document.getElementById('lessonsList');

    if (!panel || !list) return;
    title.textContent = course.title;
    desc.textContent = course.desc;
    list.innerHTML = '';

    course.lessons.forEach((l, idx) => {
        const isCompleted = !!completedLessons[l.id];
        const row = document.createElement('div');
        row.className = 'lesson-row-card';
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px;">
                <span style="font-size:1.1rem; color:${isCompleted ? 'var(--accent-emerald)' : 'var(--text-dim)'};">
                    <i class="${isCompleted ? 'fas fa-check-circle' : 'far fa-circle'}"></i>
                </span>
                <div>
                    <span style="font-size:0.7rem; color:var(--primary); font-weight:700;">${l.badge}</span>
                    <h4 style="font-size:0.95rem; margin:2px 0 0 0; color:#fff;">${l.title}</h4>
                </div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size:0.75rem; color:var(--accent-amber); font-weight:700;">+${l.xp} XP</span>
                <button class="btn-tool" style="font-size:0.75rem;"><i class="fas fa-arrow-right"></i> Entrar</button>
            </div>
        `;
        row.onclick = () => loadLesson(l);
        list.appendChild(row);
    });

    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth' });
}

function closeSyllabus() {
    const panel = document.getElementById('syllabusPanel');
    if (panel) panel.style.display = 'none';
}

// ========== 5. CARGA DE LECCIÓN Y WORKSPACE GUIADO ==========
function loadLesson(lesson) {
    activeLesson = lesson;
    if (!activeCourse) {
        activeCourse = COURSES_DATA.find(c => c.lessons.some(l => l.id === lesson.id));
    }

    showWorkspaceView();

    // Actualizar Panel de Teoría y Explicación
    document.getElementById('lessonBadge').textContent = lesson.badge;
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonTheoryText').innerHTML = lesson.theory;
    document.getElementById('lessonCodeSample').textContent = lesson.sample;
    document.getElementById('lessonTaskText').innerHTML = lesson.task;
    document.getElementById('lessonHintBox').innerHTML = lesson.hint || 'Revisa el ejemplo de código y sigue las instrucciones del desafío.';
    document.getElementById('lessonHintBox').style.display = 'none';
    document.getElementById('hintBtnText').textContent = '¿Necesitas una pista?';

    // Status bar
    const sbTitle = document.getElementById('sbCurrentLessonTitle');
    if (sbTitle) sbTitle.textContent = `${activeCourse.title} · ${lesson.badge}`;

    // Renderizar requisitos
    const reqsBox = document.getElementById('lessonRequirements');
    reqsBox.innerHTML = '';
    lesson.reqs.forEach((r, idx) => {
        const item = document.createElement('div');
        item.className = 'req-item';
        item.id = `req_${idx}`;
        item.innerHTML = `
            <i class="far fa-circle" style="color:var(--text-dim);"></i>
            <span>${r.text}</span>
        `;
        reqsBox.appendChild(item);
    });

    // Configurar modo (Consola pura vs Web visual)
    const isWeb = activeCourse.mode === 'web';
    const modeTag = document.getElementById('editorModeName');
    const webTabs = document.getElementById('webFileTabs');
    const previewFrame = document.getElementById('previewFrame');
    const consoleOutput = document.getElementById('consoleOutput');
    const cssEditor = document.getElementById('codeEditorCss');
    const jsEditor = document.getElementById('codeEditorJs');

    if (isWeb) {
        modeTag.textContent = 'Web Frontend (HTML / CSS)';
        webTabs.style.display = 'flex';
        previewFrame.style.display = 'block';
        consoleOutput.style.display = 'none';

        document.getElementById('codeEditorMain').value = lesson.starterHtml || '';
        if (cssEditor) cssEditor.value = lesson.starterCss || '';
        if (jsEditor) jsEditor.value = lesson.starterJs || '';
        switchFileTab('html');
    } else {
        modeTag.textContent = 'JavaScript / Consola de Lógica';
        webTabs.style.display = 'none';
        previewFrame.style.display = 'none';
        consoleOutput.style.display = 'block';
        if (cssEditor) cssEditor.style.display = 'none';
        if (jsEditor) jsEditor.style.display = 'none';
        document.getElementById('codeEditorMain').style.display = 'block';
        document.getElementById('codeEditorMain').value = lesson.starterCode || '';
    }

    document.getElementById('testResultPill').textContent = 'Esperando ejecución...';
    document.getElementById('testResultPill').style.color = 'var(--text-dim)';
    updateLineGutters();
}

function toggleLessonHint() {
    const box = document.getElementById('lessonHintBox');
    const btn = document.getElementById('hintBtnText');
    if (!box) return;
    const isHidden = box.style.display === 'none';
    box.style.display = isHidden ? 'block' : 'none';
    btn.textContent = isHidden ? 'Ocultar pista' : '¿Necesitas una pista?';
}

function resetLessonCode() {
    if (!activeLesson) return;
    if (activeCourse.mode === 'web') {
        document.getElementById('codeEditorMain').value = activeLesson.starterHtml || '';
        document.getElementById('codeEditorCss').value = activeLesson.starterCss || '';
        document.getElementById('codeEditorJs').value = activeLesson.starterJs || '';
    } else {
        document.getElementById('codeEditorMain').value = activeLesson.starterCode || '';
    }
    updateLineGutters();
}

function switchFileTab(tab) {
    activeFileTab = tab;
    ['html', 'css', 'js'].forEach(t => {
        const btn = document.getElementById(`tab${t.charAt(0).toUpperCase() + t.slice(1)}`);
        if (btn) btn.classList.remove('active');
    });

    const activeBtn = document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
    if (activeBtn) activeBtn.classList.add('active');

    const mainTa = document.getElementById('codeEditorMain');
    const cssTa = document.getElementById('codeEditorCss');
    const jsTa = document.getElementById('codeEditorJs');

    mainTa.style.display = tab === 'html' ? 'block' : 'none';
    cssTa.style.display = tab === 'css' ? 'block' : 'none';
    jsTa.style.display = tab === 'js' ? 'block' : 'none';

    updateLineGutters();
}

// ========== 6. EJECUCIÓN Y VALIDACIÓN DE CÓDIGO ==========
function runAndValidateLesson() {
    if (!activeLesson) return;
    const isWeb = activeCourse.mode === 'web';
    const pill = document.getElementById('testResultPill');

    if (isWeb) {
        runWebLessonValidation();
    } else {
        runConsoleLessonValidation();
    }
}

function appendConsoleLine(consoleBox, prefix, text, color) {
    const line = document.createElement('div');
    if (color) line.style.color = color;
    if (prefix) {
        const sp = document.createElement('span');
        sp.textContent = prefix + ' ';
        sp.style.color = color || '#38bdf8';
        line.appendChild(sp);
    }
    line.appendChild(document.createTextNode(String(text == null ? '' : text)));
    consoleBox.appendChild(line);
}

function applyLessonTestResults(results, pill) {
    let allPassed = true;
    results.forEach((passed, idx) => {
        const reqEl = document.getElementById(`req_${idx}`);
        if (reqEl) {
            if (passed) {
                reqEl.className = 'req-item passed';
                reqEl.querySelector('i').className = 'fas fa-check-circle';
            } else {
                allPassed = false;
                reqEl.className = 'req-item failed';
                reqEl.querySelector('i').className = 'fas fa-times-circle';
            }
        }
    });
    if (allPassed) {
        pill.style.color = 'var(--accent-emerald)';
        pill.textContent = '✓ ¡Desafío superado! (+XP)';
        if (!completedLessons[activeLesson.id]) {
            completedLessons[activeLesson.id] = true;
            localStorage.setItem('lernisyCompletedLessons', JSON.stringify(completedLessons));
            addXp(activeLesson.xp || 30);
        }
    } else {
        pill.style.color = 'var(--accent-amber)';
        pill.textContent = 'Faltan requisitos por cumplir';
    }
}

function buildConsoleCheckSnippet(lessonId, sourceCode) {
    const srcJson = JSON.stringify(sourceCode || '');
    if (lessonId === 'log-1') {
        return `return [__logs.length > 0 && __logs[0].trim().length > 0];`;
    }
    if (lessonId === 'log-2') {
        return `
            const _nivel = (typeof nivel !== 'undefined') ? nivel : window.nivel;
            const _leng = (typeof lenguaje !== 'undefined') ? lenguaje : window.lenguaje;
            return [_nivel === 1, _leng === 'JavaScript', __logs.some(l => String(l).includes('1'))];
        `;
    }
    if (lessonId === 'log-3') {
        return `
            const _src = ${srcJson};
            const _hasEdad = typeof ((typeof edad !== 'undefined') ? edad : window.edad) === 'number';
            const _hasIfElse = /\\bif\\s*\\(/.test(_src) && /\\belse\\b/.test(_src);
            const _printedMayor = __logs.some(l => String(l).toLowerCase().includes('mayor'));
            return [_hasEdad, _hasIfElse, _printedMayor];
        `;
    }
    if (lessonId === 'log-4') {
        return `
            const _nums = [1, 2, 3, 4, 5];
            return [__logs.length >= 5, _nums.every(n => __logs.some(l => String(l).includes(String(n))))];
        `;
    }
    if (lessonId === 'log-5') {
        return `
            const _fn = (typeof sumar === 'function') ? sumar : window.sumar;
            if (typeof _fn !== 'function') return [false, false, false];
            return [true, _fn(5, 7) === 12, _fn(100, 250) === 350];
        `;
    }
    if (lessonId === 'algo-1') {
        return `
            const _fn = (typeof busquedaBinaria === 'function') ? busquedaBinaria : window.busquedaBinaria;
            if (typeof _fn !== 'function') return [false, false];
            return [_fn([2, 5, 8, 12, 16], 8) === 2, _fn([10, 20, 30], 99) === -1];
        `;
    }
    return `return [];`;
}

let _activeSandboxRun = null;

function runConsoleLessonValidation() {
    const code = document.getElementById('codeEditorMain').value;
    const consoleBox = document.getElementById('consoleOutput');
    const pill = document.getElementById('testResultPill');
    let sandboxFrame = document.getElementById('consoleSandboxFrame');
    if (!sandboxFrame) {
        sandboxFrame = document.createElement('iframe');
        sandboxFrame.id = 'consoleSandboxFrame';
        sandboxFrame.setAttribute('sandbox', 'allow-scripts');
        sandboxFrame.style.display = 'none';
        document.body.appendChild(sandboxFrame);
    }

    consoleBox.textContent = '';
    if (_activeSandboxRun && _activeSandboxRun.timer) clearTimeout(_activeSandboxRun.timer);
    const runId = 'run_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    const checkCode = buildConsoleCheckSnippet(activeLesson.id, code);
    const safeUserCode = code.replace(/<\/script>/gi, '<\\/script>');

    const onMsg = (ev) => {
        if (ev.source !== sandboxFrame.contentWindow) return;
        const data = ev.data || {};
        if (data.type !== 'lernisy-console-result' || data.runId !== runId) return;
        window.removeEventListener('message', onMsg);
        if (_activeSandboxRun && _activeSandboxRun.timer) clearTimeout(_activeSandboxRun.timer);
        _activeSandboxRun = null;

        (data.logs || []).forEach(entry => {
            if (entry.kind === 'error') appendConsoleLine(consoleBox, '✖', entry.text, 'var(--accent-rose)');
            else appendConsoleLine(consoleBox, '>', entry.text, '');
        });
        if (data.error) {
            appendConsoleLine(consoleBox, '', 'Error de ejecución: ' + data.error, 'var(--accent-rose)');
            pill.style.color = 'var(--accent-rose)';
            pill.textContent = 'Error en el código';
            return;
        }
        if (Array.isArray(data.results)) {
            applyLessonTestResults(data.results, pill);
        }
    };

    const timer = setTimeout(() => {
        window.removeEventListener('message', onMsg);
        sandboxFrame.srcdoc = '';
        appendConsoleLine(consoleBox, '✖', 'Tiempo límite excedido (¿posible bucle infinito?).', 'var(--accent-rose)');
        pill.style.color = 'var(--accent-rose)';
        pill.textContent = 'Tiempo agotado';
        _activeSandboxRun = null;
    }, 2500);

    _activeSandboxRun = { runId, timer, onMsg };
    window.addEventListener('message', onMsg);

    sandboxFrame.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><script>
        (function(){
            const __runId = ${JSON.stringify(runId)};
            const __logs = [];
            const __entries = [];
            const __fmt = (a) => {
                if (typeof a === 'object' && a !== null) {
                    try { return JSON.stringify(a); } catch(_) { return String(a); }
                }
                return String(a);
            };
            const console = {
                log: (...args) => {
                    const s = args.map(__fmt).join(' ');
                    __logs.push(s);
                    __entries.push({ kind: 'log', text: s });
                },
                error: (...args) => {
                    __entries.push({ kind: 'error', text: args.map(__fmt).join(' ') });
                }
            };
            try {
                ${safeUserCode}
                const __results = (function(){ ${checkCode} })();
                window.parent.postMessage({ type: 'lernisy-console-result', runId: __runId, logs: __entries, results: __results }, '*');
            } catch (err) {
                window.parent.postMessage({ type: 'lernisy-console-result', runId: __runId, logs: __entries, error: String(err && err.message ? err.message : err) }, '*');
            }
        })();
    <\/script></body></html>`;
}

function buildWebCheckSnippet(lessonId) {
    if (lessonId === 'web-1') {
        return `
            const h1 = document.querySelector('header h1');
            const p = document.querySelector('main p');
            return [!!h1 && h1.textContent.trim().length > 0, !!p && p.textContent.trim().length > 0];
        `;
    }
    if (lessonId === 'web-2') {
        return `
            const caja = document.querySelector('.caja');
            if (!caja) return [false, false];
            const style = window.getComputedStyle(caja);
            const hasRadius = style.borderRadius !== '0px';
            return [style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent', hasRadius];
        `;
    }
    return `return [];`;
}

function runWebLessonValidation() {
    const htmlCode = document.getElementById('codeEditorMain').value;
    const cssCode = document.getElementById('codeEditorCss').value;
    const jsCode = document.getElementById('codeEditorJs').value;
    const iframe = document.getElementById('previewFrame');
    const pill = document.getElementById('testResultPill');
    const runId = 'web_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    const checkCode = buildWebCheckSnippet(activeLesson.id);
    const safeJs = jsCode.replace(/<\/script>/gi, '<\\/script>');

    const onMsg = (ev) => {
        if (ev.source !== iframe.contentWindow) return;
        const data = ev.data || {};
        if (data.type !== 'lernisy-web-test' || data.runId !== runId) return;
        window.removeEventListener('message', onMsg);
        clearTimeout(timer);
        if (Array.isArray(data.results)) {
            applyLessonTestResults(data.results, pill);
        }
    };
    const timer = setTimeout(() => window.removeEventListener('message', onMsg), 2500);
    window.addEventListener('message', onMsg);

    const probe = `<script>window.addEventListener('load',function(){try{const __r=(function(){${checkCode}})();window.parent.postMessage({type:'lernisy-web-test',runId:${JSON.stringify(runId)},results:__r},'*');}catch(e){window.parent.postMessage({type:'lernisy-web-test',runId:${JSON.stringify(runId)},results:[]},'*');}});<\/script>`;
    iframe.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${cssCode}</style></head><body>${htmlCode}<script>${safeJs}<\/script>${probe}</body></html>`;
}

// ========== 7. GUTTERS Y NÚMEROS DE LÍNEA ==========
function updateLineGutters() {
    const activeTa = getActiveTextarea();
    const gutter = document.getElementById('lineGutter');
    if (activeTa && gutter) {
        const lineCount = (activeTa.value.match(/\n/g) || []).length + 1;
        let lines = '';
        for (let i = 1; i <= lineCount; i++) {
            lines += i + '\n';
        }
        gutter.textContent = lines;
        gutter.scrollTop = activeTa.scrollTop;
    }
}

function getActiveTextarea() {
    if (!activeCourse || activeCourse.mode === 'console') {
        return document.getElementById('codeEditorMain');
    }
    if (activeFileTab === 'html') return document.getElementById('codeEditorMain');
    if (activeFileTab === 'css') return document.getElementById('codeEditorCss');
    return document.getElementById('codeEditorJs');
}

function setupEditorEvents() {
    ['codeEditorMain', 'codeEditorCss', 'codeEditorJs'].forEach(id => {
        const ta = document.getElementById(id);
        if (ta) {
            ta.addEventListener('input', updateLineGutters);
            ta.addEventListener('scroll', () => {
                const g = document.getElementById('lineGutter');
                if (g) g.scrollTop = ta.scrollTop;
            });
            ta.addEventListener('keydown', handleTabKey);
        }
    });
}

function handleTabKey(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;
        this.value = this.value.substring(0, start) + '  ' + this.value.substring(end);
        this.selectionStart = this.selectionEnd = start + 2;
        updateLineGutters();
    }
}

// ========== 8. SANDBOX LIBRE ==========
function switchSbTab(tab) {
    ['html', 'css', 'js'].forEach(t => {
        const btn = document.getElementById(`sbTab${t.charAt(0).toUpperCase() + t.slice(1)}`);
        const area = document.getElementById(`sbEditor${t.charAt(0).toUpperCase() + t.slice(1)}`);
        if (btn) btn.classList.remove('active');
        if (area) area.style.display = 'none';
    });

    const activeBtn = document.getElementById(`sbTab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
    const activeArea = document.getElementById(`sbEditor${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
    if (activeBtn) activeBtn.classList.add('active');
    if (activeArea) {
        activeArea.style.display = 'block';
        activeArea.focus();
    }
}

function runSandbox() {
    const html = document.getElementById('sbEditorHtml').value;
    const css = document.getElementById('sbEditorCss').value;
    const js = document.getElementById('sbEditorJs').value;
    const iframe = document.getElementById('sbPreviewFrame');

    iframe.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
}

function loadSandboxPreset(preset) {
    if (preset === 'canvas') {
        document.getElementById('sbEditorHtml').value = '<canvas id="c" width="360" height="240" style="background:#000; border:2px solid #38bdf8; display:block; margin:20px auto;"></canvas>';
        document.getElementById('sbEditorCss').value = 'body { margin: 0; background: #0b0e14; }';
        document.getElementById('sbEditorJs').value = 'const c = document.getElementById("c");\nconst ctx = c.getContext("2d");\nlet x = 50;\nfunction draw() {\n  ctx.clearRect(0,0,c.width,c.height);\n  ctx.fillStyle = "#38bdf8";\n  ctx.beginPath();\n  ctx.arc(x, 120, 15, 0, Math.PI*2);\n  ctx.fill();\n  x = (x + 2) % c.width;\n  requestAnimationFrame(draw);\n}\ndraw();';
    } else {
        document.getElementById('sbEditorHtml').value = '<div style="text-align:center; padding:40px; font-family:sans-serif; background:#12161f; color:white; min-height:100vh;">\n  <h2>Clicker Demo</h2>\n  <p id="cuenta" style="font-size:2.5rem; color:#38bdf8;">0</p>\n  <button id="btn" style="padding:10px 20px; font-size:1rem; cursor:pointer; background:#38bdf8; border:none; border-radius:8px; font-weight:bold;">¡Hacer Click!</button>\n</div>';
        document.getElementById('sbEditorCss').value = 'body { margin: 0; }';
        document.getElementById('sbEditorJs').value = 'let n = 0;\ndocument.getElementById("btn").addEventListener("click", () => {\n  n++;\n  document.getElementById("cuenta").textContent = n;\n});';
    }
    runSandbox();
}

function downloadSandbox() {
    const html = document.getElementById('sbEditorHtml').value;
    const css = document.getElementById('sbEditorCss').value;
    const js = document.getElementById('sbEditorJs').value;
    const full = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Lernisy Sandbox</title><style>${css}</style></head><body>${html}<script>${js}<\/script></body></html>`;
    const blob = new Blob([full], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mi-proyecto.html';
    a.click();
    URL.revokeObjectURL(url);
}

// ========== 9. PERFIL & PANTALLA COMPLETA ==========
function toggleFullScreen() {
    const icon = document.getElementById('fsIcon');
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(console.warn);
        if (icon) icon.className = 'fas fa-compress';
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            if (icon) icon.className = 'fas fa-expand';
        }
    }
}

function syncUserProfile() {
    try {
        const profile = JSON.parse(localStorage.getItem('lernisyUserProfile') || '{}');
        const stats = JSON.parse(localStorage.getItem('lernisyUserStats') || '{}');

        const nickEl = document.getElementById('userNick');
        const avEl = document.getElementById('userAvatar');
        const xpEl = document.getElementById('userXp');

        if (nickEl) nickEl.textContent = '@' + (profile.nickname || 'invitado');
        if (avEl) avEl.textContent = profile.avatar || '🎓';
        if (xpEl) xpEl.textContent = stats.xp || 0;
    } catch(e) {
        console.warn(e);
    }
}

function addXp(pts) {
    try {
        const stats = JSON.parse(localStorage.getItem('lernisyUserStats') || '{"xp":0,"level":1}');
        stats.xp = (stats.xp || 0) + pts;
        stats.level = Math.floor(stats.xp / 100) + 1;
        localStorage.setItem('lernisyUserStats', JSON.stringify(stats));
        syncUserProfile();
    } catch(e) {
        console.warn(e);
    }
}

// Atajos (Ctrl + Enter)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        const ws = document.getElementById('view-workspace');
        if (ws && ws.classList.contains('active')) {
            runAndValidateLesson();
        } else if (document.getElementById('view-sandbox').classList.contains('active')) {
            runSandbox();
        }
    }
});

// Inicialización de la Aplicación
document.addEventListener('DOMContentLoaded', () => {
    syncUserProfile();
    setupEditorEvents();
    showCatalogView(); // Siempre iniciar en el catálogo estructurado de cursos!
    console.log('⚡ Lernisy Code estructurado listo.');
});
