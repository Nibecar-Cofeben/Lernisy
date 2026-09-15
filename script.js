// ==========================================================================
// LERNISY · MOTOR EDUCATIVO INTERACTIVO & GAMIFICADO (v3.0)
// ==========================================================================

// ========== 1. SINTETIZADOR DE AUDIO WEB (WEB AUDIO API) ==========
let audioCtx = null;
let audioEnabled = localStorage.getItem('lernisyAudio') !== 'false';

function getAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playSound(type) {
    if (!audioEnabled) return;
    try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;

        if (type === 'click') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(800, now + 0.04);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.04);
        } else if (type === 'correct') {
            [523.25, 659.25, 783.99].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + i * 0.07);
                gain.gain.setValueAtTime(0.1, now + i * 0.07);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.2);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + i * 0.07);
                osc.stop(now + i * 0.07 + 0.2);
            });
        } else if (type === 'wrong') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.linearRampToValueAtTime(120, now + 0.16);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.16);
        } else if (type === 'levelup') {
            const notes = [440, 554.37, 659.25, 880];
            notes.forEach((f, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, now + idx * 0.09);
                gain.gain.setValueAtTime(0.12, now + idx * 0.09);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.09);
                osc.stop(now + idx * 0.09 + 0.35);
            });
        } else if (type === 'badge') {
            [784, 987.77, 1174.66, 1567.98].forEach((f, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(f, now + idx * 0.06);
                gain.gain.setValueAtTime(0.1, now + idx * 0.06);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.25);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.06);
                osc.stop(now + idx * 0.06 + 0.25);
            });
        }
    } catch (e) {
        console.warn('Audio effect error:', e);
    }
}

function toggleAudio() {
    audioEnabled = !audioEnabled;
    localStorage.setItem('lernisyAudio', audioEnabled);
    updateAudioUI();
    if (audioEnabled) playSound('click');
}

function updateAudioUI() {
    const icon = document.getElementById('audioIcon');
    const status = document.getElementById('settingsAudioStatus');
    if (icon) {
        icon.className = audioEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    }
    if (status) {
        status.textContent = audioEnabled ? 'Activado' : 'Silenciado';
    }
}

// ========== 2. CONFIGURACIÓN CURRICULAR & DATOS DE CLASES ==========
const gradesByLevel = {
    primaria: ['1°', '2°', '3°', '4°', '5°', '6°', '7°'],
    secundaria: ['1°', '2°', '3°', '4°', '5°'],
    universitario: ['1°', '2°', '3°', '4°', '5°', 'Posgrado'],
    particular: ['Sin grado', 'Programación', 'Idiomas', 'Habilidades']
};

const subjectsByLevel = {
    primaria: ['Matemáticas', 'Lengua', 'Ciencias', 'Sociales', 'Arte'],
    secundaria: ['Matemática', 'Lengua', 'Física', 'Química', 'Historia'],
    universitario: ['Programación', 'Matemática Superior', 'Física Universitaria', 'Diseño'],
    particular: ['Programación', 'Inglés', 'Oratoria', 'Diseño Web']
};

// Catálogo Curricular Completo Oficial
const officialClasses = [
    // --- SECUNDARIA 1° ---
    {
        id: 'sec-1-mat-1',
        level: 'secundaria',
        grade: '1°',
        subject: 'Matemática',
        title: 'Lógica Proposicional y Tablas de Verdad',
        description: 'Aprende qué es una proposición, operadores lógicos (conjunción, disyunción, negación) y cómo construir tablas de verdad.',
        theory: `
            <h3>1. ¿Qué es una Proposición Lógica?</h3>
            <p>Una proposición es un enunciado declarativo que tiene la propiedad fundamental de ser <strong>verdadero (V)</strong> o <strong>falso (F)</strong>, pero nunca ambos a la vez ni ambiguo.</p>
            <div class="concept-highlight-box">
                <h4><i class="fas fa-lightbulb"></i> Ejemplos:</h4>
                <p>• <em>"El Sol es una estrella"</em> (Verdadero).<br>• <em>"2 + 2 = 5"</em> (Falso).<br>• <em>"¿Qué hora es?"</em> (No es proposición, es una pregunta).</p>
            </div>
            <h3>2. Conectivos Lógicos Fundamentales</h3>
            <p>• <strong>Negación (¬p):</strong> Invierte el valor de verdad. Si p es V, ¬p es F.<br>
            • <strong>Conjunción (p ∧ q):</strong> Es verdadera <em>únicamente</em> cuando ambas proposiciones son verdaderas.<br>
            • <strong>Disyunción (p ∨ q):</strong> Es verdadera cuando al menos una de las dos es verdadera.<br>
            • <strong>Condicional (p → q):</strong> Solo es falsa si el antecedente es verdadero y el consecuente es falso.</p>
        `,
        exercises: [
            {
                question: '¿Cuál de las siguientes frases es una proposición lógica válida?',
                options: ['¡Qué hermoso día!', 'París es la capital de Francia', '¿Fuiste a la escuela?', 'Por favor cierra la puerta'],
                answer: 1,
                explanation: 'Solo "París es la capital de Francia" puede evaluarse objetivamente como verdadera o falsa.'
            },
            {
                question: 'Si p es V y q es F, ¿cuál es el valor de (p ∧ q)?',
                options: ['Verdadero', 'Falso', 'Indeterminado', 'Ambos'],
                answer: 1,
                explanation: 'La conjunción (∧) exige que ambas proposiciones sean verdaderas para dar verdadero.'
            }
        ],
        author: 'Prof. Nibecar',
        official: true
    },
    {
        id: 'sec-1-mat-2',
        level: 'secundaria',
        grade: '1°',
        subject: 'Matemática',
        title: 'Ecuaciones de Primer Grado',
        description: 'Domina el despeje de la incógnita x aplicando la propiedad uniforme de la igualdad paso a paso.',
        theory: `
            <h3>¿Qué es una Ecuación Lineal?</h3>
            <p>Una ecuación es una igualdad entre dos expresiones algebraicas que contiene una o más incógnitas. Despejar significa aislar la incógnita <em>x</em>.</p>
            <div class="concept-highlight-box">
                <h4><i class="fas fa-balance-scale"></i> Regla de oro del despeje:</h4>
                <p>Lo que está sumando pasa al otro miembro restando, lo que está multiplicando pasa dividiendo (con su mismo signo), y viceversa.</p>
            </div>
            <p><strong>Ejemplo resuelto:</strong><br>
            <code>3x + 5 = 20</code><br>
            <code>3x = 20 - 5</code><br>
            <code>3x = 15</code><br>
            <code>x = 15 / 3  =>  x = 5</code></p>
        `,
        exercises: [
            {
                question: 'Resuelve: 2x - 4 = 10. ¿Cuánto vale x?',
                options: ['x = 5', 'x = 7', 'x = 3', 'x = 14'],
                answer: 1,
                explanation: '2x = 10 + 4 = 14. Por lo tanto, x = 14 / 2 = 7.'
            }
        ],
        author: 'Prof. Nibecar',
        official: true
    },
    {
        id: 'sec-1-len-1',
        level: 'secundaria',
        grade: '1°',
        subject: 'Lengua',
        title: 'Coherencia, Cohesión y Tipos de Texto',
        description: 'Diferencia textos narrativos, expositivos y argumentativos, y aplica conectores lógicos para una redacción impecable.',
        theory: `
            <h3>Propiedades del Texto</h3>
            <p>Un texto no es una simple suma de oraciones; requiere dos propiedades fundamentales:</p>
            <p>• <strong>Coherencia:</strong> Unidad de sentido alrededor de un tema global.<br>
            • <strong>Cohesión:</strong> Conexión gramatical y léxica entre oraciones mediante conectores, elipsis y sinónimos.</p>
        `,
        exercises: [
            {
                question: '¿Qué conector expresa oposición o contraste?',
                options: ['Por lo tanto', 'Sin embargo', 'Además', 'En primer lugar'],
                answer: 1,
                explanation: '"Sin embargo" es un conector adversativo que introduce una contraposición.'
            }
        ],
        author: 'Lic. Morales',
        official: true
    },
    {
        id: 'sec-1-fis-1',
        level: 'secundaria',
        grade: '1°',
        subject: 'Física',
        title: 'Introducción a la Medición y el Método Científico',
        description: 'Aprende los pasos de la investigación científica, magnitudes fundamentales y el Sistema Internacional de Unidades (SI).',
        theory: `
            <h3>El Método Científico</h3>
            <p>1. Observación meticulosa del fenómeno natural.<br>
            2. Planteo del problema o pregunta de investigación.<br>
            3. Formulación de hipótesis predictiva comprobable.<br>
            4. Experimentación controlada y registro de datos.<br>
            5. Análisis de resultados y formulación de conclusiones o leyes.</p>
        `,
        exercises: [
            {
                question: '¿Cuál es la unidad de longitud en el Sistema Internacional (SI)?',
                options: ['Pulgada', 'Kilómetro', 'Metro', 'Yarda'],
                answer: 2,
                explanation: 'El metro (m) es la unidad base de longitud en el Sistema Internacional.'
            }
        ],
        author: 'Dra. Vega',
        official: true
    },

    // --- SECUNDARIA 2° ---
    {
        id: 'sec-2-mat-1',
        level: 'secundaria',
        grade: '2°',
        subject: 'Matemática',
        title: 'Teorema de Pitágoras y Triángulos Rectángulos',
        description: 'Aplica a² + b² = c² para calcular catetos e hipotenusas en situaciones cotidianas de geometría.',
        theory: `
            <h3>Enunciado del Teorema de Pitágoras</h3>
            <p>En todo triángulo rectángulo, el cuadrado de la longitud de la hipotenusa es igual a la suma de los cuadrados de las longitudes de los catetos:</p>
            <div class="concept-highlight-box">
                <h4><i class="fas fa-shapes"></i> Fórmula:</h4>
                <p style="font-size:1.3rem; font-weight:800; font-family:monospace;">c² = a² + b²</p>
            </div>
            <p><strong>Ejemplo clásico (3-4-5):</strong><br>
            Catetos a = 3, b = 4.<br>
            c² = 3² + 4² = 9 + 16 = 25<br>
            c = √25 = 5.</p>
        `,
        exercises: [
            {
                question: 'Si los catetos miden 6 cm y 8 cm, ¿cuánto mide la hipotenusa?',
                options: ['14 cm', '10 cm', '12 cm', '48 cm'],
                answer: 1,
                explanation: '6² + 8² = 36 + 64 = 100. √100 = 10 cm.'
            }
        ],
        author: 'Prof. Nibecar',
        official: true
    },
    {
        id: 'sec-2-qui-1',
        level: 'secundaria',
        grade: '2°',
        subject: 'Química',
        title: 'Estructura Atómica y Modelos Atómicos',
        description: 'Descubre los componentes del átomo: protones, neutrones, electrones y los aportes de Rutherford y Bohr.',
        theory: `
            <h3>Partículas Subatómicas</h3>
            <p>• <strong>Protón (p+):</strong> Carga positiva, ubicado en el núcleo atómico.<br>
            • <strong>Neutrón (n0):</strong> Sin carga eléctrica, en el núcleo junto a los protones.<br>
            • <strong>Electrón (e-):</strong> Carga negativa, orbita en la nube electrónica alrededor del núcleo.</p>
        `,
        exercises: [
            {
                question: '¿Qué partículas componen el núcleo de un átomo?',
                options: ['Electrones y protones', 'Protones y neutrones', 'Solo electrones', 'Neutrones y fotones'],
                answer: 1,
                explanation: 'El núcleo atómico concentra los protones y neutrones.'
            }
        ],
        author: 'Dr. Rossi',
        official: true
    },

    // --- SECUNDARIA 3° ---
    {
        id: 'sec-3-fis-1',
        level: 'secundaria',
        grade: '3°',
        subject: 'Física',
        title: 'Cinemática: Movimiento Rectilíneo Uniforme (MRU)',
        description: 'Aprende la relación entre velocidad constante, distancia y tiempo: v = d / t.',
        theory: `
            <h3>Características del MRU</h3>
            <p>1. La trayectoria es una línea recta.<br>
            2. La velocidad se mantiene <strong>constante</strong> tanto en módulo como en dirección.<br>
            3. La aceleración es cero (a = 0).</p>
            <div class="concept-highlight-box">
                <h4><i class="fas fa-tachometer-alt"></i> Ecuación horaria:</h4>
                <p style="font-size:1.2rem; font-family:monospace;">x(t) = x₀ + v · t</p>
            </div>
        `,
        exercises: [
            {
                question: 'Un vehículo se desplaza a 20 m/s constantes durante 10 segundos. ¿Qué distancia recorre?',
                options: ['2 metros', '200 metros', '20 metros', '100 metros'],
                answer: 1,
                explanation: 'd = v · t = 20 m/s · 10 s = 200 m.'
            }
        ],
        author: 'Ing. Fernández',
        official: true
    },

    // --- SECUNDARIA 4° & 5° ---
    {
        id: 'sec-4-qui-1',
        level: 'secundaria',
        grade: '4°',
        subject: 'Química',
        title: 'Enlaces Químicos: Iónico, Covalente y Metálico',
        description: 'Cómo se unen los átomos para alcanzar la estabilidad electrónica y la regla del octeto.',
        theory: `
            <h3>La Regla del Octeto</h3>
            <p>Los átomos tienden a ceder, ganar o compartir electrones hasta completar 8 electrones en su capa más externa (capa de valencia), imitando la configuración de un gas noble.</p>
            <p>• <strong>Enlace Iónico:</strong> Transferencia de electrones entre un metal y un no-metal (ej. NaCl).<br>
            • <strong>Enlace Covalente:</strong> Compartición de pares de electrones entre no-metales (ej. H₂O, CO₂).</p>
        `,
        exercises: [
            {
                question: '¿Qué tipo de enlace se forma cuando se comparten electrones?',
                options: ['Enlace iónico', 'Enlace metálico', 'Enlace covalente', 'Enlace nuclear'],
                answer: 2,
                explanation: 'El enlace covalente se caracteriza por la compartición mutua de pares de electrones.'
            }
        ],
        author: 'Prof. Nibecar',
        official: true
    },

    // --- PRIMARIA ---
    {
        id: 'prim-3-mat-1',
        level: 'primaria',
        grade: '3°',
        subject: 'Matemáticas',
        title: 'Las Fracciones Divertidas: Partes de un Todo',
        description: 'Aprende a dividir pizzas, chocolates y figuras en partes iguales con numerador y denominador.',
        theory: `
            <h3>¿Qué es una Fracción?</h3>
            <p>Una fracción representa una parte de una unidad que ha sido dividida en partes <strong>iguales</strong>.</p>
            <p>• <strong>Numerador (arriba):</strong> Indica cuántas partes tomamos.<br>
            • <strong>Denominador (abajo):</strong> Indica en cuántas partes iguales se dividió el todo.</p>
            <div class="concept-highlight-box">
                <h4>🍕 ¡Pensa en una pizza!</h4>
                <p>Si cortamos una pizza en 8 porciones iguales y nos comemos 3 porciones, representamos eso como <strong>3/8</strong>.</p>
            </div>
        `,
        exercises: [
            {
                question: 'Si divido una barra de chocolate en 4 partes iguales y tomo 2, ¿qué fracción tengo?',
                options: ['1/4', '2/4 (la mitad)', '4/2', '3/4'],
                answer: 1,
                explanation: 'Tomaste 2 de las 4 partes: 2/4, que simplificado equivale a 1/2.'
            }
        ],
        author: 'Maestra Sofía',
        official: true
    },
    {
        id: 'prim-4-cie-1',
        level: 'primaria',
        grade: '4°',
        subject: 'Ciencias',
        title: 'El Sistema Solar y Nuestros Vecinos Cósmicos',
        description: 'Conoce los planetas rocosos y gaseosos, el Sol y los movimientos de rotación y traslación de la Tierra.',
        theory: `
            <h3>Planetas del Sistema Solar</h3>
            <p>En orden desde el Sol:<br>
            1. Mercurio<br>2. Venus<br>3. Tierra (¡nuestro hogar!)<br>4. Marte<br>5. Júpiter (el gigante)<br>6. Saturno (con anillos brillantes)<br>7. Urano<br>8. Neptuno</p>
        `,
        exercises: [
            {
                question: '¿Cuál es el planeta más cercano al Sol?',
                options: ['Venus', 'Mercurio', 'Marte', 'Júpiter'],
                answer: 1,
                explanation: 'Mercurio es el primer planeta y el más cercano al Sol.'
            }
        ],
        author: 'Prof. Galaxia',
        official: true
    },

    // --- UNIVERSITARIO ---
    {
        id: 'uni-1-prog-1',
        level: 'universitario',
        grade: '1°',
        subject: 'Programación',
        title: 'Algoritmos, Complejidad Temporal y Big-O',
        description: 'Analiza la eficiencia de algoritmos mediante la notación Big-O (O(1), O(n), O(log n), O(n²)).',
        theory: `
            <h3>Notación Asintótica Big-O</h3>
            <p>La notación Big-O describe el límite superior del tiempo de ejecución de un algoritmo en función del tamaño de entrada <em>n</em> en el peor caso.</p>
            <p>• <strong>O(1):</strong> Tiempo constante (acceso a elemento por índice en un array).<br>
            • <strong>O(log n):</strong> Tiempo logarítmico (búsqueda binaria).<br>
            • <strong>O(n):</strong> Tiempo lineal (búsqueda secuencial).<br>
            • <strong>O(n log n):</strong> Tiempo cuasilineal (MergeSort, QuickSort promedio).<br>
            • <strong>O(n²):</strong> Tiempo cuadrático (BubbleSort, bucles anidados).</p>
        `,
        exercises: [
            {
                question: '¿Cuál es la complejidad temporal de la Búsqueda Binaria sobre un array ordenado?',
                options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
                answer: 2,
                explanation: 'En cada paso divide el espacio de búsqueda a la mitad, resultando en O(log n).'
            }
        ],
        author: 'Nibecar Dev Team',
        official: true
    }
];

// Tutoriales de la Comunidad
const communityClasses = [
    {
        id: 'tut-1',
        type: 'tutorial',
        title: 'Técnica Pomodoro: Enfoque y Cero Distracciones',
        description: 'Organiza tus sesiones en bloques de 25 minutos de estudio concentrado y 5 minutos de descanso.',
        theory: `
            <h3>Pasos del Método Pomodoro</h3>
            <p>1. Elige la tarea o lección que vas a estudiar.<br>
            2. Pon un temporizador de 25 minutos.<br>
            3. Estudia sin revisar redes sociales ni celular hasta que suene la alarma.<br>
            4. Toma una pausa corta de 5 minutos.<br>
            5. Cada 4 pomodoros, tómate un descanso largo de 20 a 30 minutos.</p>
        `,
        exercises: [],
        author: 'Comunidad Lernisy',
        official: false
    },
    {
        id: 'tut-2',
        type: 'tutorial',
        title: 'Técnicas de Repetición Espaciada y Flashcards',
        description: 'Cómo recordar fórmulas y conceptos a largo plazo sin olvidar todo después del examen.',
        theory: `
            <h3>La Curva del Olvido de Ebbinghaus</h3>
            <p>Nuestro cerebro olvida el 50% de lo aprendido en 24 horas si no se repasa. Repasar a intervalos crecientes (día 1, día 3, día 7, día 15) consolida la memoria a largo plazo.</p>
        `,
        exercises: [],
        author: 'EstudianteTop',
        official: false
    }
];

// Tareas y Retos Oficiales
let tasks = [
    {
        id: 'task-1',
        title: 'Reto Semanal de Lógica y Razonamiento',
        description: 'Construye la tabla de verdad completa para la proposición ¬(p ∧ q) y determina si es una tautología, contingencia o contradicción.',
        official: true,
        dueDate: '2026-09-20',
        xpReward: 120,
        type: 'school'
    },
    {
        id: 'task-2',
        title: 'Práctica de Laboratorio Casero: Densidad de Líquidos',
        description: 'Coloca en un vaso transparente agua, aceite y miel. Explica por qué no se mezclan y cuál queda en el fondo.',
        official: true,
        dueDate: '2026-09-25',
        xpReward: 150,
        type: 'school'
    },
    {
        id: 'task-3',
        title: 'Desafío de Código: Función Palíndromo',
        description: 'Escribe una función que determine si una palabra se lee igual al derecho y al revés (ej. "reconocer").',
        official: false,
        dueDate: '2026-09-30',
        xpReward: 180,
        type: 'school'
    }
];

// Aulas Virtuales con Foros y Miembros
let aulas = [
    {
        id: 'aula-101',
        name: 'Club de Ciencias & Tecnología Nibecar',
        description: 'Espacio de exploración, experimentos científicos, física moderna y programación.',
        membersCount: 28,
        items: ['sec-1-fis-1', 'sec-2-qui-1', 'uni-1-prog-1'],
        tasks: ['task-1', 'task-2'],
        threads: [
            {
                id: 't-1',
                title: '¿Alguien tiene dudas con la tabla de verdad de la tarea 1?',
                author: 'Lucas_Coder',
                time: 'Hace 2 horas',
                content: 'Estuve haciendo la tabla para ¬(p ∧ q) y me dio 3 Verdaderos y 1 Falso. ¿A ustedes les dio lo mismo?',
                likes: 4,
                replies: [
                    { author: 'Prof. Nibecar', content: '¡Excelente Lucas! Efectivamente da V, V, V, F porque solo cuando ambas son verdaderas el interior da V y la negación lo hace F.' }
                ]
            },
            {
                id: 't-2',
                title: 'Compartan tips para el experimento de densidad de fluidos',
                author: 'Camila_Bio',
                time: 'Ayer',
                content: 'Les recomiendo usar colorante vegetal en el agua para que se vea mucho más clara la separación con el aceite!',
                likes: 6,
                replies: []
            }
        ]
    },
    {
        id: 'aula-102',
        name: 'Matemática y Lógica 1° Año',
        description: 'Salón oficial de ejercitación y consultas de álgebra y geometría.',
        membersCount: 34,
        items: ['sec-1-mat-1', 'sec-1-mat-2', 'sec-2-mat-1'],
        tasks: ['task-1'],
        threads: []
    }
];

// Catálogo Wordwall Games
let wordwallGames = [
    {
        id: 'ww-1',
        title: 'Rueda de la Fortuna: Cultura General',
        description: 'Gira la ruleta y pon a prueba tu rapidez mental con preguntas variadas.',
        url: 'https://wordwall.net/es/embed/406085a6f9c24097b6a48f4bb023d517?themeId=1&templateId=5&fontStackId=0',
        author: 'Lernisy'
    },
    {
        id: 'ww-2',
        title: 'Emparejar: Banderas y Países',
        description: 'Conecta cada bandera con su respectivo país en este juego de geografía interactivo.',
        url: 'https://wordwall.net/es/embed/406085a6f9c24097b6a48f4bb023d517?themeId=2&templateId=3&fontStackId=0',
        author: 'Lernisy'
    }
];

// ========== 3. SISTEMA DE USUARIO & GAMIFICACIÓN ==========
let currentUser = null;
let currentLevel = 'secundaria';
let currentGrade = '1°';
let currentSubject = 'Matemática';
let currentClass = null;
let currentAula = null;

// Progreso del usuario
let userStats = {
    xp: 0,
    level: 1,
    streak: 1,
    lastLoginDate: new Date().toDateString(),
    completedClasses: [],
    unlockedBadges: [],
    triviaHighScore: 0,
    mathHighScore: 0,
    hangmanWins: 0,
    memotestBestMoves: 99
};

// 12 Medallas y Logros Gamificados
const ALL_BADGES = [
    { id: 'first_step', icon: '🚀', title: 'Primer Paso', desc: 'Completa tu primera lección' },
    { id: 'streak_fire', icon: '🔥', title: 'En Llamas', desc: 'Racha diaria de estudio activa' },
    { id: 'math_genius', icon: '🧠', title: 'Cerebro Matemático', desc: 'Completa 2 lecciones de Matemática' },
    { id: 'daily_champ', icon: '🎯', title: 'Tiro Certero', desc: 'Resuelve un Reto del Día' },
    { id: 'quick_math', icon: '⚡', title: 'Mente Veloz', desc: 'Alcanza 8+ aciertos en Cálculo 60s' },
    { id: 'word_master', icon: '🔤', title: 'Ahorcado Pro', desc: 'Descubre 3 palabras en Ahorcado' },
    { id: 'memory_ace', icon: '🧩', title: 'Memoria Épica', desc: 'Completa el Memotest' },
    { id: 'xp_300', icon: '🏆', title: 'Liga Dorada', desc: 'Acumula 300+ XP en tu cuenta' },
    { id: 'scholar_5', icon: '📚', title: 'Erudito Escolar', desc: 'Completa 4 lecciones' },
    { id: 'community_voice', icon: '💬', title: 'Voz Participativa', desc: 'Publica en el Foro de un aula' },
    { id: 'chameleon', icon: '🎨', title: 'Camaleón Visual', desc: 'Prueba los distintos temas' },
    { id: 'master_5', icon: '🎓', title: 'Maestro Lernisy', desc: 'Alcanza el Nivel 3' }
];

function loadUserStats() {
    try {
        const saved = localStorage.getItem('lernisyUserStats');
        if (saved) {
            userStats = Object.assign(userStats, JSON.parse(saved));
        }

        // Verificar racha de días
        const today = new Date().toDateString();
        if (userStats.lastLoginDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            if (userStats.lastLoginDate === yesterday) {
                userStats.streak = (userStats.streak || 1) + 1;
            } else {
                userStats.streak = 1;
            }
            userStats.lastLoginDate = today;
            saveUserStats();
        }
    } catch (e) {
        console.error('Error loading stats:', e);
    }
}

function saveUserStats() {
    try {
        localStorage.setItem('lernisyUserStats', JSON.stringify(userStats));
    } catch (e) {
        console.error('Error saving stats:', e);
    }
}

function addXP(points) {
    userStats.xp += points;
    const prevLevel = userStats.level;
    userStats.level = Math.floor(userStats.xp / 100) + 1;

    if (userStats.level > prevLevel) {
        playSound('levelup');
        showNotif(`🎉 ¡Felicidades! Subiste al Nivel ${userStats.level}!`);
        launchConfetti();
        checkBadgeUnlock('master_5');
    }

    if (userStats.xp >= 300) {
        checkBadgeUnlock('xp_300');
    }

    saveUserStats();
    updateGamificationUI();
}

function checkBadgeUnlock(badgeId) {
    if (!userStats.unlockedBadges.includes(badgeId)) {
        userStats.unlockedBadges.push(badgeId);
        saveUserStats();
        playSound('badge');
        const badge = ALL_BADGES.find(b => b.id === badgeId);
        if (badge) {
            showNotif(`🏅 ¡Logro Desbloqueado: "${badge.title}"!`);
            launchConfetti();
        }
        renderBadgesList();
    }
}

function updateGamificationUI() {
    // Header Stats
    const hLvl = document.getElementById('headerLevel');
    const hXp = document.getElementById('headerPoints');
    const hStr = document.getElementById('headerStreak');
    if (hLvl) hLvl.textContent = userStats.level;
    if (hXp) hXp.textContent = userStats.xp;
    if (hStr) hStr.textContent = userStats.streak;

    // Profile Screen Stats
    const pRole = document.getElementById('profileRole');
    const pCurXp = document.getElementById('profileCurrentXp');
    const pNextXp = document.getElementById('profileNextLevelXp');
    const pNextLvl = document.getElementById('profileNextLevel');
    const pBar = document.getElementById('profileXpBar');

    if (pRole) pRole.textContent = `Nivel ${userStats.level}`;
    const nextLevelThreshold = userStats.level * 100;
    const currentLevelProgress = userStats.xp % 100;
    if (pCurXp) pCurXp.textContent = currentLevelProgress;
    if (pNextXp) pNextXp.textContent = 100;
    if (pNextLvl) pNextLvl.textContent = userStats.level + 1;
    if (pBar) pBar.style.width = `${Math.min(100, Math.max(5, currentLevelProgress))}%`;

    // Render badges
    renderBadgesList();
    renderCompletedClasses();
}

function renderBadgesList() {
    const list = document.getElementById('achievementsList');
    const countEl = document.getElementById('achievementsCount');
    if (!list) return;

    list.innerHTML = '';
    let unlockedCount = 0;

    ALL_BADGES.forEach(badge => {
        const isUnlocked = userStats.unlockedBadges.includes(badge.id);
        if (isUnlocked) unlockedCount++;

        const card = document.createElement('div');
        card.className = `achievement-badge ${isUnlocked ? 'unlocked' : ''}`;
        card.innerHTML = `
            <div class="achievement-icon">${badge.icon}</div>
            <div class="achievement-title">${badge.title}</div>
            <div class="achievement-desc">${badge.desc}</div>
        `;
        list.appendChild(card);
    });

    if (countEl) countEl.textContent = unlockedCount;
}

function renderCompletedClasses() {
    const list = document.getElementById('completedClassesList');
    if (!list) return;

    if (!userStats.completedClasses || userStats.completedClasses.length === 0) {
        list.innerHTML = '<p style="color:var(--text-muted);">Aún no has completado ninguna lección.</p>';
        return;
    }

    list.innerHTML = '';
    userStats.completedClasses.forEach(classId => {
        const c = officialClasses.find(x => x.id === classId) || communityClasses.find(x => x.id === classId);
        if (c) {
            const div = document.createElement('div');
            div.className = 'card pulse-hover';
            div.style.padding = '12px 18px';
            div.style.marginBottom = '8px';
            div.innerHTML = `
                <div style="font-size:1.4rem; color:var(--accent-emerald);"><i class="fas fa-check-circle"></i></div>
                <div style="flex:1;">
                    <h4 style="font-size:0.95rem; margin-bottom:2px;">${c.title}</h4>
                    <p style="font-size:0.8rem; color:var(--text-muted);">${c.subject || 'Tutorial'} · ${c.grade || ''}</p>
                </div>
            `;
            div.onclick = () => openClassDetail(c);
            list.appendChild(div);
        }
    });
}

function resetUserProgress() {
    if (confirm('¿Estás seguro de que quieres reiniciar tu progreso local de XP y lecciones?')) {
        userStats = {
            xp: 0,
            level: 1,
            streak: 1,
            lastLoginDate: new Date().toDateString(),
            completedClasses: [],
            unlockedBadges: [],
            triviaHighScore: 0,
            mathHighScore: 0,
            hangmanWins: 0,
            memotestBestMoves: 99
        };
        saveUserStats();
        updateGamificationUI();
        showNotif('Progreso local reiniciado');
    }
}

// ========== 4. NAVEGACIÓN ENTRE PANTALLAS (SCREENS) ==========
function showScreen(screenId, param) {
    playSound('click');

    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`${screenId}-screen`) || document.getElementById(screenId);

    if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Actualizar nav inferior
    document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => btn.classList.remove('active'));
    const navMap = {
        'main': 'navMain',
        'school-levels': 'navEscolar',
        'grades': 'navEscolar',
        'subjects': 'navEscolar',
        'classes': 'navEscolar',
        'class-detail': 'navEscolar',
        'games': 'navGames',
        'ranking': 'navRanking'
    };
    if (navMap[screenId]) {
        const navEl = document.getElementById(navMap[screenId]);
        if (navEl) navEl.classList.add('active');
    }

    // Actualizar nav pills y sidebar links
    document.querySelectorAll('.nav-pill, .sidebar-link').forEach(link => link.classList.remove('active'));
    const sideMap = {
        'main': 'sideNavMain',
        'aulas': 'sideNavAulas',
        'my-aulas': 'sideNavAulas',
        'aula-detail': 'sideNavAulas',
        'banco-examenes': 'sideNavBanco',
        'rendir-examen': 'sideNavBanco',
        'school-levels': 'sideNavCurriculo',
        'grades': 'sideNavCurriculo',
        'subjects': 'sideNavCurriculo',
        'classes': 'sideNavCurriculo',
        'class-detail': 'sideNavCurriculo',
        'idiomas': 'sideNavIdiomas',
        'games': 'sideNavGames',
        'ranking': 'sideNavRanking'
    };
    if (sideMap[screenId]) {
        const sideEl = document.getElementById(sideMap[screenId]);
        if (sideEl) sideEl.classList.add('active');
    }

    // Cerrar sidebar en móvil si está abierto
    const sidebar = document.getElementById('appSidebar');
    if (sidebar && window.innerWidth <= 900) {
        sidebar.classList.remove('open');
    }

    // Hooks específicos al abrir pantallas
    
    
    // Actualizar título del topbar superior
    const titleEl = document.getElementById('topbarTitleText');
    const iconEl = document.getElementById('topbarIcon');
    const screenTitles = {
        'main': { title: 'Panel Principal', icon: 'fa-home' },
        'aulas': { title: 'Aulas Privadas', icon: 'fa-chalkboard-teacher' },
        'aula-detail': { title: 'Salón de Clases', icon: 'fa-door-open' },
        'banco-examenes': { title: 'Banco de Exámenes & Evaluaciones', icon: 'fa-file-signature' },
        'rendir-examen': { title: 'Evaluación Interactiva', icon: 'fa-pen' },
        'school-levels': { title: 'Niveles Curriculares', icon: 'fa-school' },
        'grades': { title: 'Grados y Años', icon: 'fa-layer-group' },
        'subjects': { title: 'Materias y Asignaturas', icon: 'fa-book' },
        'classes': { title: 'Lecciones y Clases', icon: 'fa-book-open' },
        'class-detail': { title: 'Contenido de la Lección', icon: 'fa-book-reader' },
        'idiomas': { title: 'Práctica de Idiomas', icon: 'fa-language' },
        'games': { title: 'Práctica Interactiva', icon: 'fa-gamepad' },
        'ranking': { title: 'Ranking Académico', icon: 'fa-trophy' },
        'tasks': { title: 'Tareas y Desafíos', icon: 'fa-tasks' },
        'task-detail': { title: 'Detalle de Tarea', icon: 'fa-clipboard-list' },
        'profile': { title: 'Mi Perfil de Aprendizaje', icon: 'fa-user-graduate' },
        'settings': { title: 'Configuración de Cuenta', icon: 'fa-cog' },
        'tutorials': { title: 'Métodos y Guías de Estudio', icon: 'fa-lightbulb' }
    };
    if (titleEl && screenTitles[screenId]) {
        titleEl.textContent = screenTitles[screenId].title;
        if (iconEl) iconEl.className = 'fas ' + screenTitles[screenId].icon;
    }

    if (screenId === 'main') {
        renderDashboardData();
    }

    if (screenId === 'code') {
        renderCodeChallenges();
        if (!document.getElementById('codeEditorHtml').value) loadCodeTemplate('web');
    } else if (screenId === 'idiomas') {
        renderDuoPath();
    } else if (screenId === 'classroom') {
        renderClassroomGrid();
    } else if (screenId === 'micro') {
        renderMicroCard();
    } else if (screenId === 'games') {
        initTriviaGame();
    } else if (screenId === 'ranking') {
        renderRankingTable();
    } else if (screenId === 'my-aulas' || screenId === 'aulas') {
        renderAulasView();
    } else if (screenId === 'banco-examenes') {
        renderBancoExamenesView();
    } else if (screenId === 'tasks') {
        renderTasks();
    } else if (screenId === 'tutorials') {
        renderTutorials();
    } else if (screenId === 'aula-detail' && param) {
        openAulaDetail(param);
    }
}

// ========== 5. TEMAS VISUALES (AURORA, NEÓN, CLARO, RETRO) ==========
const THEMES = ['default', 'neon', 'light', 'retro'];

function applyTheme(theme, isUserAction = false) {
    if (isUserAction) playSound('click');
    const app = document.getElementById('app');
    if (!app) return;

    app.classList.remove('theme-neon', 'theme-light', 'theme-retro');
    if (theme === 'neon') app.classList.add('theme-neon');
    else if (theme === 'light') app.classList.add('theme-light');
    else if (theme === 'retro') app.classList.add('theme-retro');

    localStorage.setItem('lernisyTheme', theme);
    if (isUserAction) {
        checkBadgeUnlock('chameleon');
    }
}

function cycleTheme() {
    const current = localStorage.getItem('lernisyTheme') || 'default';
    const nextIdx = (THEMES.indexOf(current) + 1) % THEMES.length;
    const nextTheme = THEMES[nextIdx];
    applyTheme(nextTheme, true);
    showNotif(`Tema cambiado a: ${nextTheme.toUpperCase()}`);
}

function initTheme() {
    const saved = localStorage.getItem('lernisyTheme') || 'default';
    applyTheme(saved, false);
}

// ========== 6. RETO DEL DÍA (DAILY CHALLENGE) ==========
const DAILY_QUESTIONS = [
    {
        title: 'Reto de Geometría',
        question: '¿Cuántos grados suman los ángulos interiores de cualquier triángulo plano?',
        options: ['90°', '180°', '270°', '360°'],
        answer: 1,
        explanation: 'En la geometría euclidiana, los tres ángulos interiores de cualquier triángulo siempre suman exactamente 180°.'
    },
    {
        title: 'Reto de Química',
        question: '¿Cuál es el símbolo químico del Oro en la tabla periódica?',
        options: ['Ag', 'Au', 'Fe', 'Pt'],
        answer: 1,
        explanation: 'El oro se representa como Au, del latín "Aurum" (brillante amanecer).'
    },
    {
        title: 'Reto de Física',
        question: '¿Qué ley afirma que "a toda acción corresponde una reacción de igual magnitud y sentido opuesto"?',
        options: ['1ª Ley de Newton', '2ª Ley de Newton', '3ª Ley de Newton', 'Ley de Coulomb'],
        answer: 2,
        explanation: 'La 3ª Ley de Newton o principio de acción y reacción.'
    },
    {
        title: 'Reto de Lengua',
        question: '¿Qué palabra está correctamente acentuada por ser esdrújula?',
        options: ['Canción', 'Teléfono', 'Árbol', 'Compás'],
        answer: 1,
        explanation: 'Las palabras esdrújulas llevan tilde en la antepenúltima sílaba siempre: te-LÉ-fo-no.'
    }
];

function initDailyChallenge() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const q = DAILY_QUESTIONS[dayOfYear % DAILY_QUESTIONS.length];

    const titleEl = document.getElementById('dailyChallengeTitle');
    const questEl = document.getElementById('dailyChallengeQuestion');
    const optsEl = document.getElementById('dailyChallengeOptions');
    const feedEl = document.getElementById('dailyChallengeFeedback');

    if (!titleEl || !questEl || !optsEl) return;

    titleEl.textContent = q.title;
    questEl.textContent = q.question;
    optsEl.innerHTML = '';
    if (feedEl) feedEl.style.display = 'none';

    const answeredToday = localStorage.getItem('lernisyDailyAnswered') === new Date().toDateString();

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'challenge-opt-btn';
        btn.textContent = opt;
        if (answeredToday) {
            btn.disabled = true;
            if (idx === q.answer) btn.style.borderColor = 'var(--accent-emerald)';
        } else {
            btn.onclick = () => handleDailyAnswer(idx, q.answer, q.explanation, btn);
        }
        optsEl.appendChild(btn);
    });

    if (answeredToday && feedEl) {
        feedEl.className = 'quiz-feedback show-correct';
        feedEl.textContent = '¡Ya completaste el reto de hoy! Vuelve mañana para ganar más XP.';
        feedEl.style.display = 'block';
    }
}

function handleDailyAnswer(selectedIdx, correctIdx, explanation, clickedBtn) {
    const feedEl = document.getElementById('dailyChallengeFeedback');
    document.querySelectorAll('.challenge-opt-btn').forEach(b => b.disabled = true);

    if (selectedIdx === correctIdx) {
        playSound('correct');
        clickedBtn.style.background = '#dcfce7';
        clickedBtn.style.borderColor = '#16a34a';
        clickedBtn.style.color = '#15803d';
        addXP(25);
        checkBadgeUnlock('daily_champ');
        checkBadgeUnlock('streak_fire');
        localStorage.setItem('lernisyDailyAnswered', new Date().toDateString());

        if (feedEl) {
            feedEl.className = 'quiz-feedback show-correct';
            feedEl.innerHTML = `¡Correcto! +25 XP ganados. ${explanation}`;
            feedEl.style.display = 'block';
        }
    } else {
        playSound('wrong');
        clickedBtn.style.background = '#ffe4e6';
        clickedBtn.style.borderColor = '#e11d48';
        clickedBtn.style.color = '#be123c';

        if (feedEl) {
            feedEl.className = 'quiz-feedback show-wrong';
            feedEl.innerHTML = `Incorrecto. ${explanation}`;
            feedEl.style.display = 'block';
        }
    }
}

// ========== 7. BUSCADOR GLOBAL INTELIGENTE ==========
function handleGlobalSearch(query) {
    const overlay = document.getElementById('searchResultsOverlay');
    const clearBtn = document.getElementById('searchClearBtn');
    if (!overlay) return;

    const q = query.trim().toLowerCase();
    if (clearBtn) clearBtn.style.display = q.length > 0 ? 'block' : 'none';

    if (q.length < 2) {
        overlay.style.display = 'none';
        return;
    }

    const matches = [];

    // Buscar en clases oficiales
    officialClasses.forEach(c => {
        if (c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)) {
            matches.push({ type: 'class', title: c.title, meta: `${c.subject} · ${c.grade}`, item: c });
        }
    });

    // Buscar en tareas
    tasks.forEach(t => {
        if (t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) {
            matches.push({ type: 'task', title: t.title, meta: `Tarea · ${t.xpReward || 100} XP`, item: t });
        }
    });

    // Buscar en juegos
    const gamesList = [
        { title: 'Trivia Flash', meta: 'Juego de preguntas contra reloj', type: 'trivia' },
        { title: 'Ahorcado de Ciencia', meta: 'Juego de palabras y conceptos', type: 'hangman' },
        { title: 'Memotest Conceptual', meta: 'Juego de emparejar pares', type: 'memotest' },
        { title: 'Cálculo Mental 60s', meta: 'Desafío de agilidad matemática', type: 'math' }
    ];
    gamesList.forEach(g => {
        if (g.title.toLowerCase().includes(q) || g.meta.toLowerCase().includes(q)) {
            matches.push({ type: 'game', title: g.title, meta: g.meta, gameType: g.type });
        }
    });

    if (matches.length === 0) {
        overlay.innerHTML = '<p style="color:var(--text-muted); padding:10px; font-size:0.88rem;">No se encontraron resultados para tu búsqueda.</p>';
    } else {
        overlay.innerHTML = '';
        matches.slice(0, 6).forEach(m => {
            const itemEl = document.createElement('div');
            itemEl.className = 'search-result-item';
            const iconClass = m.type === 'class' ? 'fa-book-open' : (m.type === 'task' ? 'fa-tasks' : 'fa-gamepad');
            itemEl.innerHTML = `
                <div class="search-result-icon"><i class="fas ${iconClass}"></i></div>
                <div class="search-result-info">
                    <h4>${m.title}</h4>
                    <p>${m.meta}</p>
                </div>
            `;
            itemEl.onclick = () => {
                overlay.style.display = 'none';
                if (m.type === 'class') openClassDetail(m.item);
                else if (m.type === 'task') openTaskDetail(m.item);
                else if (m.type === 'game') launchGame(m.gameType);
            };
            overlay.appendChild(itemEl);
        });
    }

    overlay.style.display = 'block';
}

function clearGlobalSearch() {
    const input = document.getElementById('globalSearchInput');
    const overlay = document.getElementById('searchResultsOverlay');
    const clearBtn = document.getElementById('searchClearBtn');
    if (input) input.value = '';
    if (overlay) overlay.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
}

// ========== 8. NAVEGACIÓN ESCOLAR: NIVELES, CURSOS & MATERIAS ==========
function selectLevel(level) {
    currentLevel = level;
    document.getElementById('gradeLevelName').textContent = level.charAt(0).toUpperCase() + level.slice(1);
    const list = document.getElementById('gradesList');
    list.innerHTML = '';

    const grades = gradesByLevel[level] || [];
    grades.forEach(grade => {
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        card.innerHTML = `
            <div class="card-icon blue"><i class="fas fa-layer-group"></i></div>
            <div class="card-info">
                <h3>${grade} Año / Grado</h3>
                <p>Materias y contenidos</p>
            </div>
        `;
        card.onclick = () => selectGrade(grade);
        list.appendChild(card);
    });

    showScreen('grades');
}

function selectGrade(grade) {
    currentGrade = grade;
    document.getElementById('subjectGradeName').textContent = `${currentLevel.toUpperCase()} · ${grade}`;
    const list = document.getElementById('subjectsList');
    list.innerHTML = '';

    const subjects = subjectsByLevel[currentLevel] || [];
    subjects.forEach(subj => {
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        const iconColor = subj.includes('Mat') ? 'blue' : (subj.includes('Fís') || subj.includes('Cien') ? 'green' : 'purple');
        card.innerHTML = `
            <div class="card-icon ${iconColor}"><i class="fas fa-book"></i></div>
            <div class="card-info">
                <h3>${subj}</h3>
                <p>Ver lecciones y ejercicios</p>
            </div>
        `;
        card.onclick = () => loadClasses(subj);
        list.appendChild(card);
    });

    showScreen('subjects');
}

function loadClasses(subject) {
    currentSubject = subject;
    document.getElementById('className').textContent = `${subject} (${currentGrade})`;
    renderClassesList('official');
    showScreen('classes');
}

function filterClassesTab(type, btn) {
    document.querySelectorAll('#classes-screen .game-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderClassesList(type);
}

function renderClassesList(type) {
    const list = document.getElementById('classesList');
    list.innerHTML = '';

    let items = [];
    if (type === 'official') {
        items = officialClasses.filter(c => c.level === currentLevel && c.grade === currentGrade && c.subject === currentSubject);
    } else {
        items = communityClasses.filter(c => c.subject === currentSubject);
    }

    if (items.length === 0) {
        list.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">
                <i class="fas fa-folder-open" style="font-size:2.5rem; margin-bottom:10px;"></i>
                <p>No hay lecciones registradas aún para este nivel y materia.</p>
                <button class="back-btn" style="margin-top:14px;" onclick="showScreen('create-class-step1')"><i class="fas fa-plus"></i> Crear la primera lección</button>
            </div>
        `;
        return;
    }

    items.forEach(c => {
        const isDone = userStats.completedClasses.includes(c.id);
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        card.innerHTML = `
            <div class="card-icon ${isDone ? 'green' : 'blue'}">
                <i class="fas ${isDone ? 'fa-check-circle' : 'fa-play'}"></i>
            </div>
            <div class="card-info" style="flex:1;">
                <h3>${c.title}</h3>
                <p>${c.description || 'Lección didáctica interactiva'}</p>
            </div>
            ${isDone ? '<span style="color:var(--accent-emerald); font-weight:700; font-size:0.85rem;"><i class="fas fa-check"></i> Hecho</span>' : ''}
        `;
        card.onclick = () => openClassDetail(c);
        list.appendChild(card);
    });
}

// ========== 9. VISOR Y EJERCICIOS DE LA CLASE ==========
function openClassDetail(c) {
    currentClass = c;
    playSound('click');

    const titleEl = document.getElementById('detailTitle');
    const metaEl = document.getElementById('detailMeta');
    const contentEl = document.getElementById('detailContent');
    const quizContainer = document.getElementById('classQuizContainer');

    if (titleEl) titleEl.textContent = c.title;
    if (metaEl) metaEl.innerHTML = `<i class="fas fa-check-circle"></i> ${c.official ? 'Oficial' : 'Comunidad'} · ${c.subject || 'General'} (${c.grade || ''})`;
    if (contentEl) contentEl.innerHTML = c.theory || `<p>${c.description || 'Sin teoría especificada.'}</p>`;

    // Guardar para continuar luego
    localStorage.setItem('lernisyLastClass', JSON.stringify(c));
    updateContinueLearningCard();

    // Renderizar preguntas interactivas
    if (quizContainer) {
        quizContainer.innerHTML = '';
        if (c.exercises && c.exercises.length > 0) {
            c.exercises.forEach((ex, qIdx) => {
                const qCard = document.createElement('div');
                qCard.className = 'quiz-question-card';
                qCard.innerHTML = `
                    <div class="quiz-question-title"><i class="fas fa-question-circle" style="color:var(--primary);"></i> Pregunta ${qIdx + 1}: ${ex.question}</div>
                    <div class="quiz-options-list" id="qOpts_${qIdx}"></div>
                    <div class="quiz-feedback" id="qFeed_${qIdx}"></div>
                `;
                quizContainer.appendChild(qCard);

                const optsDiv = qCard.querySelector(`#qOpts_${qIdx}`);
                const feedDiv = qCard.querySelector(`#qFeed_${qIdx}`);

                ex.options.forEach((optText, optIdx) => {
                    const optBtn = document.createElement('button');
                    optBtn.className = 'quiz-option-btn';
                    optBtn.innerHTML = `<span>${optText}</span> <i class="fas fa-chevron-right" style="font-size:0.8rem; color:var(--text-muted);"></i>`;
                    optBtn.onclick = () => {
                        const allBtns = optsDiv.querySelectorAll('.quiz-option-btn');
                        allBtns.forEach(b => b.disabled = true);

                        if (optIdx === ex.answer) {
                            playSound('correct');
                            optBtn.className = 'quiz-option-btn correct';
                            feedDiv.className = 'quiz-feedback show-correct';
                            feedDiv.innerHTML = `¡Excelente! Correcto. ${ex.explanation || ''}`;
                            addXP(10);
                        } else {
                            playSound('wrong');
                            optBtn.className = 'quiz-option-btn wrong';
                            feedDiv.className = 'quiz-feedback show-wrong';
                            feedDiv.innerHTML = `Respuesta incorrecta. ${ex.explanation || ''}`;
                        }
                    };
                    optsDiv.appendChild(optBtn);
                });
            });
        } else {
            quizContainer.innerHTML = '<p style="color:var(--text-muted); font-size:0.9rem;">Esta lección no contiene ejercicios prácticos adicionales.</p>';
        }
    }

    showScreen('class-detail');
}

function completeCurrentLesson() {
    if (!currentClass) return;
    if (!userStats.completedClasses.includes(currentClass.id)) {
        userStats.completedClasses.push(currentClass.id);
        addXP(50);
        checkBadgeUnlock('first_step');

        if (userStats.completedClasses.length >= 4) {
            checkBadgeUnlock('scholar_5');
        }
        if (currentClass.subject && currentClass.subject.includes('Mat')) {
            checkBadgeUnlock('math_genius');
        }

        playSound('correct');
        launchConfetti();
        showNotif('¡Lección completada! +50 XP sumados a tu perfil.');
        updateGamificationUI();
    } else {
        showNotif('Ya habías completado esta lección anteriormente.');
    }
}

function updateContinueLearningCard() {
    const cardWrap = document.getElementById('continueLearningContainer');
    const saved = localStorage.getItem('lernisyLastClass');
    if (!cardWrap || !saved) return;

    try {
        const c = JSON.parse(saved);
        document.getElementById('continueLessonTitle').textContent = c.title;
        document.getElementById('continueLessonMeta').textContent = `${c.level || ''} ${c.grade || ''} · ${c.subject || ''}`;
        cardWrap.style.display = 'block';
    } catch (e) {
        console.error(e);
    }
}

function resumeLastLesson() {
    const saved = localStorage.getItem('lernisyLastClass');
    if (saved) {
        try {
            openClassDetail(JSON.parse(saved));
        } catch (e) {
            console.error(e);
        }
    }
}

// ========== 10. MINIJUEGOS EDUCATIVOS (LERNISY GAMES) ==========
function switchGameMode(mode, btn) {
    document.querySelectorAll('.game-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    ['gameTriviaContainer', 'gameHangmanContainer', 'gameMemotestContainer', 'gameMathContainer', 'gameWordwallContainer'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    if (mode === 'trivia') {
        document.getElementById('gameTriviaContainer').style.display = 'block';
        initTriviaGame();
    } else if (mode === 'hangman') {
        document.getElementById('gameHangmanContainer').style.display = 'block';
        initHangmanGame();
    } else if (mode === 'memotest') {
        document.getElementById('gameMemotestContainer').style.display = 'block';
        initMemotestGame();
    } else if (mode === 'math') {
        document.getElementById('gameMathContainer').style.display = 'block';
        initMathSprint();
    } else if (mode === 'wordwall') {
        document.getElementById('gameWordwallContainer').style.display = 'block';
        renderWordwallGames();
    }
}

function launchGame(gameType) {
    showScreen('games');
    const btn = Array.from(document.querySelectorAll('.games-hub-tabs .game-tab-btn')).find(b => b.onclick && b.onclick.toString().includes(gameType));
    switchGameMode(gameType, btn);
}

// --- 10.1 TRIVIA FLASH ---
const TRIVIA_BANK = [
    { q: '¿Cuál es el planeta más grande de nuestro sistema solar?', options: ['Saturno', 'Júpiter', 'Neptuno', 'La Tierra'], ans: 1 },
    { q: '¿Quién propuso la teoría de la Relatividad General?', options: ['Isaac Newton', 'Nikola Tesla', 'Albert Einstein', 'Galileo Galilei'], ans: 2 },
    { q: '¿Cuál es la fórmula química del agua?', options: ['CO₂', 'NaCl', 'H₂O', 'O₂'], ans: 2 },
    { q: '¿En qué año llegó el ser humano a la Luna por primera vez?', options: ['1965', '1969', '1972', '1959'], ans: 1 },
    { q: '¿Qué órgano del cuerpo humano bombea la sangre?', options: ['Pulmón', 'Hígado', 'Cerebro', 'Corazón'], ans: 3 },
    { q: '¿Cuál es el resultado de 15 × 8?', options: ['120', '110', '130', '125'], ans: 0 },
    { q: '¿Qué gas respiramos principalmente para vivir?', options: ['Oxígeno', 'Nitrógeno', 'Helio', 'Dióxido de carbono'], ans: 0 },
    { q: '¿Cuál es la capital de Francia?', options: ['Madrid', 'Roma', 'Berlín', 'París'], ans: 3 },
    { q: '¿Cuántos lados tiene un hexágono?', options: ['5', '6', '7', '8'], ans: 1 },
    { q: '¿Cuál es el metal más ligero de la tabla periódica?', options: ['Litio', 'Aluminio', 'Hierro', 'Cobre'], ans: 0 }
];

let triviaCurrentIdx = 0;
let triviaScore = 0;
let triviaStreak = 0;
let triviaTimer = null;
let triviaSecondsLeft = 15;

function initTriviaGame() {
    triviaCurrentIdx = 0;
    triviaScore = 0;
    triviaStreak = 0;
    renderTriviaQuestion();
}

function renderTriviaQuestion() {
    clearInterval(triviaTimer);
    if (triviaCurrentIdx >= TRIVIA_BANK.length) {
        // Fin de la trivia
        addXP(triviaScore);
        const qText = document.getElementById('triviaQuestionText');
        const grid = document.getElementById('triviaOptionsGrid');
        if (qText) qText.textContent = `¡Trivia Completada! Puntuación final: ${triviaScore} pts.`;
        if (grid) {
            grid.innerHTML = `
                <div style="grid-column:1/-1; text-align:center;">
                    <button class="btn-complete-lesson" onclick="initTriviaGame()"><i class="fas fa-redo"></i> Jugar de Nuevo</button>
                </div>
            `;
        }
        return;
    }

    const q = TRIVIA_BANK[triviaCurrentIdx];
    document.getElementById('triviaQuestionCounter').textContent = `Pregunta ${triviaCurrentIdx + 1} de ${TRIVIA_BANK.length}`;
    document.getElementById('triviaQuestionText').textContent = q.q;
    document.getElementById('triviaScore').textContent = triviaScore;
    document.getElementById('triviaStreak').textContent = triviaStreak;
    const feed = document.getElementById('triviaFeedback');
    if (feed) feed.style.display = 'none';

    const grid = document.getElementById('triviaOptionsGrid');
    grid.innerHTML = '';

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'trivia-btn';
        btn.textContent = opt;
        btn.onclick = () => checkTriviaAnswer(idx, q.ans);
        grid.appendChild(btn);
    });

    // Iniciar temporizador
    triviaSecondsLeft = 15;
    const bar = document.getElementById('triviaTimerBar');
    const timeDisplay = document.getElementById('triviaTimeLeft');
    if (bar) bar.style.width = '100%';
    if (timeDisplay) timeDisplay.textContent = triviaSecondsLeft;

    triviaTimer = setInterval(() => {
        triviaSecondsLeft--;
        if (timeDisplay) timeDisplay.textContent = triviaSecondsLeft;
        if (bar) bar.style.width = `${(triviaSecondsLeft / 15) * 100}%`;

        if (triviaSecondsLeft <= 0) {
            clearInterval(triviaTimer);
            checkTriviaAnswer(-1, q.ans);
        }
    }, 1000);
}

function checkTriviaAnswer(selectedIdx, correctIdx) {
    clearInterval(triviaTimer);
    const btns = document.querySelectorAll('.trivia-btn');
    btns.forEach(b => b.disabled = true);
    const feed = document.getElementById('triviaFeedback');

    if (selectedIdx === correctIdx) {
        playSound('correct');
        triviaStreak++;
        const pointsAwarded = 10 * Math.min(triviaStreak, 3);
        triviaScore += pointsAwarded;

        if (selectedIdx >= 0 && btns[selectedIdx]) {
            btns[selectedIdx].style.background = '#dcfce7';
            btns[selectedIdx].style.borderColor = '#16a34a';
        }
        if (feed) {
            feed.className = 'quiz-feedback show-correct';
            feed.textContent = `¡Correcto! +${pointsAwarded} pts (Racha ${triviaStreak}x)`;
            feed.style.display = 'block';
        }
    } else {
        playSound('wrong');
        triviaStreak = 0;
        if (selectedIdx >= 0 && btns[selectedIdx]) {
            btns[selectedIdx].style.background = '#ffe4e6';
            btns[selectedIdx].style.borderColor = '#e11d48';
        }
        if (btns[correctIdx]) {
            btns[correctIdx].style.background = '#dcfce7';
            btns[correctIdx].style.borderColor = '#16a34a';
        }
        if (feed) {
            feed.className = 'quiz-feedback show-wrong';
            feed.textContent = selectedIdx === -1 ? '¡Tiempo agotado!' : '¡Respuesta equivocada!';
            feed.style.display = 'block';
        }
    }

    setTimeout(() => {
        triviaCurrentIdx++;
        renderTriviaQuestion();
    }, 1300);
}

// --- 10.2 AHORCADO CIENTÍFICO ---
const HANGMAN_WORDS = [
    { word: 'FOTOSINTESIS', hint: 'Proceso por el cual las plantas producen energía con luz' },
    { word: 'GRAVEDAD', hint: 'Fuerza que atrae los cuerpos hacia el centro de la Tierra' },
    { word: 'ATOMO', hint: 'Unidad fundamental de la materia compuesta por protones y neutrones' },
    { word: 'NEURONA', hint: 'Célula especializada en transmitir impulsos nerviosos' },
    { word: 'ALGORITMO', hint: 'Secuencia ordenada y finita de instrucciones para resolver un problema' },
    { word: 'GALAXIA', hint: 'Sistema masivo de estrellas, gas y polvo interestelar' },
    { word: 'OXIGENO', hint: 'Elemento indispensable para la respiración de la mayoría de seres vivos' },
    { word: 'CELULA', hint: 'Unidad anatómica fundamental de todos los organismos vivos' }
];

const HANGMAN_ASCII = [
`  +---+
  |   |
      |
      |
      |
      |
=========`,
`  +---+
  |   |
  O   |
      |
      |
      |
=========`,
`  +---+
  |   |
  O   |
  |   |
      |
      |
=========`,
`  +---+
  |   |
  O   |
 /|   |
      |
      |
=========`,
`  +---+
  |   |
  O   |
 /|\\  |
      |
      |
=========`,
`  +---+
  |   |
  O   |
 /|\\  |
 /    |
      |
=========`,
`  +---+
  |   |
  O   |
 /|\\  |
 / \\  |
      |
=========`
];

let hangmanWord = '';
let hangmanHint = '';
let hangmanGuessed = [];
let hangmanMistakes = 0;

function initHangmanGame() {
    const item = HANGMAN_WORDS[Math.floor(Math.random() * HANGMAN_WORDS.length)];
    hangmanWord = item.word.toUpperCase();
    hangmanHint = item.hint;
    hangmanGuessed = [];
    hangmanMistakes = 0;

    document.getElementById('hangmanHint').textContent = `Pista: ${hangmanHint}`;
    document.getElementById('hangmanLives').textContent = 6 - hangmanMistakes;
    document.getElementById('hangmanArt').textContent = HANGMAN_ASCII[0];
    const feed = document.getElementById('hangmanFeedback');
    if (feed) feed.style.display = 'none';

    renderHangmanDisplay();
    renderHangmanKeyboard();
}

function renderHangmanDisplay() {
    const disp = document.getElementById('hangmanWordDisplay');
    const letters = hangmanWord.split('').map(l => hangmanGuessed.includes(l) ? l : '_').join(' ');
    disp.textContent = letters;

    // Chequear victoria
    if (!letters.includes('_')) {
        playSound('correct');
        addXP(40);
        userStats.hangmanWins = (userStats.hangmanWins || 0) + 1;
        checkBadgeUnlock('word_master');
        const feed = document.getElementById('hangmanFeedback');
        if (feed) {
            feed.className = 'quiz-feedback show-correct';
            feed.textContent = '🎉 ¡Felicitaciones! Adivinaste la palabra (+40 XP).';
            feed.style.display = 'block';
        }
        document.querySelectorAll('.key-btn').forEach(b => b.disabled = true);
    }
}

function renderHangmanKeyboard() {
    const kb = document.getElementById('hangmanKeyboard');
    kb.innerHTML = '';
    'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('').forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'key-btn';
        btn.textContent = letter;
        btn.onclick = () => handleHangmanGuess(letter, btn);
        kb.appendChild(btn);
    });
}

function handleHangmanGuess(letter, btn) {
    btn.disabled = true;
    if (hangmanWord.includes(letter)) {
        playSound('click');
        hangmanGuessed.push(letter);
        renderHangmanDisplay();
    } else {
        playSound('wrong');
        hangmanMistakes++;
        document.getElementById('hangmanLives').textContent = 6 - hangmanMistakes;
        document.getElementById('hangmanArt').textContent = HANGMAN_ASCII[Math.min(hangmanMistakes, 6)];

        if (hangmanMistakes >= 6) {
            const feed = document.getElementById('hangmanFeedback');
            if (feed) {
                feed.className = 'quiz-feedback show-wrong';
                feed.textContent = `💀 ¡Fin del juego! La palabra era: ${hangmanWord}`;
                feed.style.display = 'block';
            }
            document.querySelectorAll('.key-btn').forEach(b => b.disabled = true);
        }
    }
}

// --- 10.3 MEMOTEST CONCEPTUAL ---
const MEMOTEST_PAIRS = [
    { id: 1, label: '⚡ Energía' }, { id: 1, label: 'Joule' },
    { id: 2, label: '💧 Agua' }, { id: 2, label: 'H₂O' },
    { id: 3, label: '🍎 Gravedad' }, { id: 3, label: 'Newton' },
    { id: 4, label: '📐 Triángulo' }, { id: 4, label: '180°' },
    { id: 5, label: '🔬 Célula' }, { id: 5, label: 'ADN' },
    { id: 6, label: '☀️ Sol' }, { id: 6, label: 'Fusión' },
    { id: 7, label: '⚛️ Átomo' }, { id: 7, label: 'Electrón' },
    { id: 8, label: '🌍 Tierra' }, { id: 8, label: 'Atmósfera' }
];

let memotestCards = [];
let memotestFlipped = [];
let memotestMoves = 0;
let memotestPairsFound = 0;

function initMemotestGame() {
    memotestFlipped = [];
    memotestMoves = 0;
    memotestPairsFound = 0;
    document.getElementById('memotestMoves').textContent = memotestMoves;
    document.getElementById('memotestPairs').textContent = '0/8';
    const feed = document.getElementById('memotestFeedback');
    if (feed) feed.style.display = 'none';

    // Barajar
    memotestCards = [...MEMOTEST_PAIRS].sort(() => Math.random() - 0.5);

    const grid = document.getElementById('memotestGrid');
    grid.innerHTML = '';

    memotestCards.forEach((card, idx) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'memotest-card';
        cardEl.dataset.idx = idx;
        cardEl.dataset.pairId = card.id;
        cardEl.innerHTML = '<span style="font-size:1.4rem;">❓</span>';
        cardEl.onclick = () => flipMemotestCard(cardEl, card, idx);
        grid.appendChild(cardEl);
    });
}

function flipMemotestCard(el, card, idx) {
    if (memotestFlipped.length >= 2 || el.classList.contains('flipped') || el.classList.contains('matched')) return;

    playSound('click');
    el.classList.add('flipped');
    el.innerHTML = `<span style="font-size:0.85rem; font-weight:700; text-align:center; padding:4px;">${card.label}</span>`;
    memotestFlipped.push({ el, card, idx });

    if (memotestFlipped.length === 2) {
        memotestMoves++;
        document.getElementById('memotestMoves').textContent = memotestMoves;

        const [c1, c2] = memotestFlipped;
        if (c1.card.id === c2.card.id) {
            // Pareja correcta
            playSound('correct');
            c1.el.classList.add('matched');
            c2.el.classList.add('matched');
            memotestPairsFound++;
            document.getElementById('memotestPairs').textContent = `${memotestPairsFound}/8`;
            memotestFlipped = [];

            if (memotestPairsFound === 8) {
                playSound('levelup');
                addXP(60);
                checkBadgeUnlock('memory_ace');
                const feed = document.getElementById('memotestFeedback');
                if (feed) {
                    feed.className = 'quiz-feedback show-correct';
                    feed.textContent = `🎉 ¡Memotest completado en ${memotestMoves} movimientos! (+60 XP)`;
                    feed.style.display = 'block';
                }
            }
        } else {
            // Pareja incorrecta
            setTimeout(() => {
                playSound('wrong');
                c1.el.classList.remove('flipped');
                c2.el.classList.remove('flipped');
                c1.el.innerHTML = '<span style="font-size:1.4rem;">❓</span>';
                c2.el.innerHTML = '<span style="font-size:1.4rem;">❓</span>';
                memotestFlipped = [];
            }, 800);
        }
    }
}

// --- 10.4 CÁLCULO MENTAL 60s ---
let mathScore = 0;
let mathTimer = null;
let mathTimeLeft = 60;
let mathCurrentAnswer = 0;

function initMathSprint() {
    clearInterval(mathTimer);
    mathScore = 0;
    mathTimeLeft = 60;
    document.getElementById('mathScore').textContent = 0;
    document.getElementById('mathTimeLeft').textContent = 60;
    document.getElementById('mathHighScore').textContent = userStats.mathHighScore || 0;
    document.getElementById('mathProblemDisplay').textContent = '¿Listo para el reto?';
    const input = document.getElementById('mathAnswerInput');
    if (input) {
        input.value = '';
        input.disabled = true;
    }
    const btn = document.getElementById('startMathSprintBtn');
    if (btn) btn.style.display = 'inline-block';
}

function startMathSprint() {
    mathScore = 0;
    mathTimeLeft = 60;
    document.getElementById('mathScore').textContent = 0;
    const input = document.getElementById('mathAnswerInput');
    if (input) {
        input.disabled = false;
        input.focus();
        input.onkeypress = (e) => {
            if (e.key === 'Enter') checkMathAnswer();
        };
    }
    document.getElementById('startMathSprintBtn').style.display = 'none';

    nextMathProblem();

    mathTimer = setInterval(() => {
        mathTimeLeft--;
        document.getElementById('mathTimeLeft').textContent = mathTimeLeft;
        if (mathTimeLeft <= 0) {
            clearInterval(mathTimer);
            endMathSprint();
        }
    }, 1000);
}

function nextMathProblem() {
    const ops = ['+', '-', '×'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let n1 = Math.floor(Math.random() * 12) + 1;
    let n2 = Math.floor(Math.random() * 12) + 1;

    if (op === '+') mathCurrentAnswer = n1 + n2;
    else if (op === '-') {
        if (n1 < n2) [n1, n2] = [n2, n1];
        mathCurrentAnswer = n1 - n2;
    } else {
        mathCurrentAnswer = n1 * n2;
    }

    document.getElementById('mathProblemDisplay').textContent = `${n1} ${op} ${n2} = ?`;
    const input = document.getElementById('mathAnswerInput');
    if (input) {
        input.value = '';
        input.focus();
    }
}

function checkMathAnswer() {
    const input = document.getElementById('mathAnswerInput');
    if (!input || mathTimeLeft <= 0) return;

    const val = parseInt(input.value.trim());
    if (val === mathCurrentAnswer) {
        playSound('correct');
        mathScore++;
        document.getElementById('mathScore').textContent = mathScore;
        nextMathProblem();
    } else {
        playSound('wrong');
        input.value = '';
    }
}

function endMathSprint() {
    playSound('levelup');
    addXP(mathScore * 5);
    if (mathScore > (userStats.mathHighScore || 0)) {
        userStats.mathHighScore = mathScore;
        saveUserStats();
    }
    if (mathScore >= 8) {
        checkBadgeUnlock('quick_math');
    }

    document.getElementById('mathProblemDisplay').textContent = `¡Tiempo cumplido! Lograste ${mathScore} aciertos.`;
    const input = document.getElementById('mathAnswerInput');
    if (input) input.disabled = true;
    document.getElementById('startMathSprintBtn').style.display = 'inline-block';
    document.getElementById('mathHighScore').textContent = userStats.mathHighScore;
}

// --- 10.5 WORDWALL & MODAL FULLSCREEN ---
function renderWordwallGames() {
    const list = document.getElementById('allGamesList');
    if (!list) return;
    list.innerHTML = '';

    wordwallGames.forEach(g => {
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        card.innerHTML = `
            <div class="card-icon purple"><i class="fas fa-globe"></i></div>
            <div class="card-info" style="flex:1;">
                <h3>${g.title}</h3>
                <p>${g.description || 'Juego interactivo Wordwall'}</p>
            </div>
            <button class="back-btn"><i class="fas fa-play"></i> Jugar</button>
        `;
        card.onclick = () => openFullscreenGame(g.title, g.url);
        list.appendChild(card);
    });
}

function openFullscreenGame(title, url) {
    playSound('click');
    const overlay = document.getElementById('fullscreenOverlay');
    const titleEl = document.getElementById('fullscreenTitle');
    const iframe = document.getElementById('fullscreenIframe');
    if (titleEl) titleEl.textContent = title;
    if (iframe) iframe.src = url;
    if (overlay) overlay.style.display = 'flex';
}

function closeFullscreen() {
    const overlay = document.getElementById('fullscreenOverlay');
    const iframe = document.getElementById('fullscreenIframe');
    if (iframe) iframe.src = 'about:blank';
    if (overlay) overlay.style.display = 'none';
}

// ========== 11. TAREAS Y TUTORIALES ==========
function renderTasks() {
    const list = document.getElementById('tasksList');
    if (!list) return;
    list.innerHTML = '';

    tasks.forEach(t => {
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        card.innerHTML = `
            <div class="card-icon red"><i class="fas fa-tasks"></i></div>
            <div class="card-info" style="flex:1;">
                <h3>${t.title}</h3>
                <p>${t.description}</p>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">
                    <i class="fas fa-calendar-alt"></i> Vence: ${t.dueDate || 'Sin fecha'} · <strong>+${t.xpReward || 100} XP</strong>
                </div>
            </div>
        `;
        card.onclick = () => openTaskDetail(t);
        list.appendChild(card);
    });
}

function filterTasksTab(type, btn) {
    document.querySelectorAll('#tasks-screen .game-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderTasks();
}

function openTaskDetail(t) {
    playSound('click');
    document.getElementById('taskDetailTitle').textContent = t.title;
    document.getElementById('taskDetailMeta').textContent = `${t.official ? 'Oficial' : 'Comunidad'} · Recompensa: +${t.xpReward || 100} XP`;
    document.getElementById('taskDetailContent').innerHTML = `
        <p style="font-size:1.05rem; margin-bottom:16px;">${t.description}</p>
        <div class="form-group" style="margin-top:20px;">
            <label>Tu entrega o respuesta:</label>
            <textarea class="form-textarea" rows="4" placeholder="Escribe aquí tu desarrollo o respuesta a la consigna..."></textarea>
        </div>
        <button class="login-option" onclick="submitTask('${t.id}', ${t.xpReward || 100})"><i class="fas fa-paper-plane"></i> Entregar Tarea</button>
    `;
    showScreen('task-detail');
}

function submitTask(taskId, xp) {
    playSound('correct');
    addXP(xp);
    launchConfetti();
    showNotif(`¡Tarea entregada con éxito! Has ganado +${xp} XP.`);
    showScreen('tasks');
}

function renderTutorials() {
    const list = document.getElementById('tutorialsList');
    if (!list) return;
    list.innerHTML = '';

    communityClasses.forEach(tut => {
        const card = document.createElement('div');
        card.className = 'card pulse-hover';
        card.innerHTML = `
            <div class="card-icon cyan"><i class="fas fa-lightbulb"></i></div>
            <div class="card-info" style="flex:1;">
                <h3>${tut.title}</h3>
                <p>${tut.description}</p>
            </div>
        `;
        card.onclick = () => openClassDetail(tut);
        list.appendChild(card);
    });
}

// ========== 13. RANKING & PODIO ==========
const MOCK_LEADERBOARD = [
    { name: 'CyberEinstein', xp: 2650, level: 27, avatar: '🥇', bg: '#f59e0b' },
    { name: 'AstroLearner', xp: 1840, level: 19, avatar: '🥈', bg: '#64748b' },
    { name: 'BioGenius', xp: 1420, level: 15, avatar: '🥉', bg: '#b45309' },
    { name: 'MathWizard', xp: 980, level: 10, avatar: '⚡', bg: '#3b82f6' },
    { name: 'QuantumCoder', xp: 820, level: 9, avatar: '💻', bg: '#8b5cf6' },
    { name: 'CosmoStudent', xp: 640, level: 7, avatar: '🚀', bg: '#ec4899' },
    { name: 'HistorianPro', xp: 510, level: 6, avatar: '📜', bg: '#10b981' }
];

function renderRankingTable() {
    const list = document.getElementById('rankingList');
    if (!list) return;
    list.innerHTML = '';

    // Incorporar al usuario actual en la lista y ordenar por XP
    const fullList = [...MOCK_LEADERBOARD];
    const userEntry = {
        name: currentUser ? (currentUser.displayName || 'Tú') : 'Tú (Estudiante)',
        xp: userStats.xp,
        level: userStats.level,
        avatar: '🎓',
        isMe: true,
        bg: '#6366f1'
    };
    fullList.push(userEntry);
    fullList.sort((a, b) => b.xp - a.xp);

    // Actualizar Podio
    if (fullList[0]) {
        document.getElementById('podiumName1').textContent = fullList[0].name;
        document.getElementById('podiumXp1').textContent = `${fullList[0].xp} XP`;
    }
    if (fullList[1]) {
        document.getElementById('podiumName2').textContent = fullList[1].name;
        document.getElementById('podiumXp2').textContent = `${fullList[1].xp} XP`;
    }
    if (fullList[2]) {
        document.getElementById('podiumName3').textContent = fullList[2].name;
        document.getElementById('podiumXp3').textContent = `${fullList[2].xp} XP`;
    }

    fullList.forEach((user, pos) => {
        const row = document.createElement('div');
        row.className = 'ranking-row';
        if (user.isMe) {
            row.style.background = 'var(--primary-light)';
            row.style.fontWeight = '700';
        }
        row.innerHTML = `
            <div class="ranking-pos">${pos + 1}°</div>
            <div class="ranking-user-info">
                <div class="ranking-row-avatar" style="background:${user.bg};">${user.avatar}</div>
                <div>
                    <div>${user.name} ${user.isMe ? '<span style="font-size:0.75rem; color:var(--primary);">(Tú)</span>' : ''}</div>
                    <span style="font-size:0.75rem; color:var(--text-muted);">Nivel ${user.level}</span>
                </div>
            </div>
            <div class="ranking-xp-badge">${user.xp} XP</div>
        `;
        list.appendChild(row);
    });
}

// ========== 14. CONFETI & EFECTOS VISUALES ==========
function launchConfetti() {
    const colors = ['#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6', '#06b6d4'];
    for (let i = 0; i < 35; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = `${1.8 + Math.random() * 1.5}s`;
        piece.style.animationDelay = `${Math.random() * 0.4}s`;
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 3500);
    }
}

// Notificación Toast
let notifTimeout = null;
function showNotif(msg) {
    const el = document.getElementById('notification');
    const msgEl = document.getElementById('notifMessage');
    if (!el || !msgEl) return;

    msgEl.textContent = msg;
    el.classList.add('show');
    clearTimeout(notifTimeout);
    notifTimeout = setTimeout(() => {
        el.classList.remove('show');
    }, 3200);
}

// Modales y menús
function toggleMobileMenu() {
    const dd = document.getElementById('loginDropdown');
    if (dd) dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}

function toggleUserMenu() {
    toggleMobileMenu();
}

function toggleCreateMenu() {
    const cm = document.getElementById('createMenu');
    if (cm) cm.style.display = cm.style.display === 'none' ? 'block' : 'none';
}

function toggleNotifications() {
    const panel = document.getElementById('notificationsPanel');
    if (panel) panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function markAllNotifRead() {
    const badge = document.getElementById('notificationBadge');
    if (badge) badge.style.display = 'none';
    const list = document.getElementById('notificationsList');
    if (list) list.innerHTML = '<p style="font-size:0.85rem; color:var(--text-muted); text-align:center; padding:16px 0;">No tienes notificaciones pendientes.</p>';
}

function redirectToLogin() {
    window.location.href = '/login/?continue=/lernisy/';
}

function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.reload();
}

function checkAuth() {
    try {
        const raw = localStorage.getItem('currentUser');
        if (raw) {
            const u = JSON.parse(raw);
            if (u && (u.name || u.username || u.email)) {
                currentUser = {
                    displayName: u.name || u.username || u.email.split('@')[0],
                    email: u.email || ''
                };
                const guest = document.getElementById('guest-menu');
                const authMenu = document.getElementById('authenticated-menu');
                if (guest) guest.style.display = 'none';
                if (authMenu) authMenu.style.display = 'block';

                const avatarDisp = document.getElementById('avatarDisplay');
                const userDisp = document.getElementById('userInfoDisplay');
                const nameDisp = document.getElementById('settingsUserName');
                const pName = document.getElementById('profileName');

                const initial = (currentUser.displayName || 'U')[0].toUpperCase();
                if (avatarDisp) avatarDisp.textContent = initial;
                if (userDisp) userDisp.textContent = initial;
                if (nameDisp) nameDisp.textContent = currentUser.displayName;
                if (pName) pName.textContent = currentUser.displayName;
            }
        }
    } catch (e) {
        console.error(e);
    }
}

// ========== 15. INICIALIZACIÓN GLOBAL AL CARGAR ==========
document.addEventListener('DOMContentLoaded', () => {
    initFirestore();
    loadUserProfile();

    initTheme();
    loadUserStats();
    checkAuth();
    updateGamificationUI();
    updateAudioUI();
    initDailyChallenge();
    updateContinueLearningCard();
    loadSavedAulas();
    updateProfileUI();

    // Contador en hero
    const aCount = document.getElementById('heroAulasCount');
    if (aCount) aCount.textContent = privateAulas.length;
    const sAulasCount = document.getElementById('sidebarAulasCount');
    if (sAulasCount) sAulasCount.textContent = privateAulas.length;

    // Click fuera para cerrar overlays flotantes
    document.addEventListener('click', (e) => {
        const dd = document.getElementById('loginDropdown');
        const notif = document.getElementById('notificationsPanel');
        const createM = document.getElementById('createMenu');
        const overlay = document.getElementById('searchResultsOverlay');

        if (dd && dd.style.display === 'block' && !e.target.closest('#loginDropdown') && !e.target.closest('#userAvatarHeader') && !e.target.closest('.hamburger-btn')) {
            dd.style.display = 'none';
        }
        if (notif && notif.style.display === 'block' && !e.target.closest('#notificationsPanel') && !e.target.closest('.header-action-btn')) {
            notif.style.display = 'none';
        }
        if (createM && createM.style.display === 'block' && !e.target.closest('#createMenu') && !e.target.closest('.plus-circle')) {
            createM.style.display = 'none';
        }
        if (overlay && overlay.style.display === 'block' && !e.target.closest('.search-container')) {
            overlay.style.display = 'none';
        }
    });

    console.log('✨ Lernisy v3.0 inicializado con éxito.');
});

// ========== 16. MANEJADORES DE FORMULARIOS & MODALES ADICIONALES ==========

function hideLoginModal() {
    const m = document.getElementById('loginModal');
    if (m) m.style.display = 'none';
}

function hideAssignModal() {
    const m = document.getElementById('assignAulaModal');
    if (m) m.style.display = 'none';
}

function openAvatarPicker() {
    const avatars = ['🎓', '🧠', '🚀', '🔬', '⚡', '🦉', '🦁', '🦊', '🎨', '🌟', '💻', '🌍'];
    const chosen = prompt(`Elige un emoji para tu avatar:\n${avatars.join('  ')}`, userStats.avatar || '🎓');
    if (chosen && chosen.trim()) {
        userStats.avatar = chosen.trim();
        saveUserStats();
        const pAv = document.getElementById('profileAvatarText');
        const hAv = document.getElementById('avatarDisplay');
        if (pAv) pAv.textContent = userStats.avatar;
        if (hAv) hAv.textContent = userStats.avatar;
        showNotif('¡Avatar actualizado!');
    }
}

// Creación de Clases (Paso 1 y Paso 2)
let pendingClassStep1 = null;

function updateStep1Grades() {
    const lvl = document.getElementById('step1Level').value;
    const gradeSelect = document.getElementById('step1Grade');
    const subjSelect = document.getElementById('step1Subject');
    if (!gradeSelect || !subjSelect) return;

    gradeSelect.innerHTML = '';
    subjSelect.innerHTML = '';

    const grades = gradesByLevel[lvl] || ['1°'];
    grades.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g;
        opt.textContent = g;
        gradeSelect.appendChild(opt);
    });

    const subjects = subjectsByLevel[lvl] || ['General'];
    subjects.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = s;
        subjSelect.appendChild(opt);
    });
}

function handleStep1Submit(e) {
    e.preventDefault();
    const title = document.getElementById('step1Title').value.trim();
    const level = document.getElementById('step1Level').value;
    const grade = document.getElementById('step1Grade').value;
    const subject = document.getElementById('step1Subject').value;

    if (!title) return alert('Por favor ingresa un título');

    pendingClassStep1 = { title, level, grade, subject };
    showScreen('create-class-step2');
}

function saveCreatedClass() {
    const theory = document.getElementById('editorTheory').value.trim();
    const exercisesRaw = document.getElementById('editorExercises').value.trim();

    if (!theory) return alert('Por favor escribe el contenido de la lección.');

    const newClass = {
        id: 'com-' + Date.now(),
        title: pendingClassStep1 ? pendingClassStep1.title : 'Lección de la Comunidad',
        level: pendingClassStep1 ? pendingClassStep1.level : 'secundaria',
        grade: pendingClassStep1 ? pendingClassStep1.grade : '1°',
        subject: pendingClassStep1 ? pendingClassStep1.subject : 'General',
        theory: `<p>${theory.replace(/\n/g, '<br>')}</p>`,
        description: theory.slice(0, 100) + '...',
        author: currentUser ? currentUser.displayName : 'Estudiante',
        official: false,
        exercises: []
    };

    communityClasses.unshift(newClass);
    addXP(40);
    showNotif('¡Lección publicada con éxito! +40 XP');
    launchConfetti();
    openClassDetail(newClass);
}

// Creación de Tareas
function handleCreateTask(e) {
    e.preventDefault();
    const title = document.getElementById('taskTitle').value.trim();
    const desc = document.getElementById('taskDescription').value.trim();
    const due = document.getElementById('taskDueDate').value;

    if (!title) return alert('Ingresa un título');

    const newTask = {
        id: 'task_' + Date.now(),
        title,
        description: desc || 'Sin descripción',
        dueDate: due || 'Próximamente',
        official: false,
        xpReward: 100
    };

    tasks.unshift(newTask);
    addXP(20);
    showNotif('¡Tarea creada con éxito!');
    showScreen('tasks');
}

// Creación de Juegos Wordwall
function handleCreateWordwall(e) {
    e.preventDefault();
    const title = document.getElementById('wordwallTitle').value.trim();
    let url = document.getElementById('wordwallUrl').value.trim();

    if (!title || !url) return alert('Completa todos los campos');

    // Convertir a embed si es un link estándar
    if (url.includes('wordwall.net/resource/')) {
        url = url.replace('/resource/', '/embed/');
    } else if (url.includes('wordwall.net/es/resource/')) {
        url = url.replace('/es/resource/', '/embed/');
    }

    wordwallGames.unshift({
        id: 'ww_' + Date.now(),
        title,
        description: 'Recurso didáctico interactivo',
        url,
        author: currentUser ? currentUser.displayName : 'Comunidad'
    });

    addXP(25);
    showNotif('¡Juego añadido exitosamente!');
    switchGameMode('wordwall');
}

// Creación de Minijuegos
function handleCreateGame(e) {
    e.preventDefault();
    const title = document.getElementById('gameTitle').value.trim();
    const desc = document.getElementById('gameDesc').value.trim();

    if (!title) return alert('Completa los campos');

    wordwallGames.unshift({
        id: 'g_' + Date.now(),
        title,
        description: desc || 'Juego creado por la comunidad',
        url: 'about:blank',
        author: currentUser ? currentUser.displayName : 'Comunidad'
    });

    addXP(30);
    showNotif('¡Juego publicado!');
    switchGameMode('wordwall');
}

// Asignar a Aula
function assignItemToAula() {
    const sel = document.getElementById('assignAulaSelect');
    if (!sel || !currentClass) return;
    const aulaId = sel.value;
    const aula = aulas.find(a => a.id === aulaId);
    if (aula) {
        if (!aula.items) aula.items = [];
        if (!aula.items.includes(currentClass.id)) {
            aula.items.push(currentClass.id);
            showNotif(`Clase asignada a "${aula.name}"`);
        } else {
            showNotif('La clase ya está en esta aula');
        }
    }
    hideAssignModal();
}

// ==========================================================================
// 17. LERNISY CODE ENGINE (IDE EN VIVO & DESAFÍOS)
// ==========================================================================
let currentCodeTab = 'html';
let activeCodeChallenge = null;

const CODE_CHALLENGES = [
    {
        id: 'code-ch-1',
        title: 'Tu primera tarjeta de presentación Web',
        desc: 'Crea un contenedor con un título <h1>, un párrafo <p> con tu bio y un botón <button> con la clase "btn-saludo".',
        starterHtml: '<div class="tarjeta">\n  <h1>¡Hola, mundo!</h1>\n  <p>Soy un nuevo programador en Lernisy.</p>\n  <button class="btn-saludo">Saludar</button>\n</div>',
        starterCss: '.tarjeta {\n  background: #f1f5f9;\n  padding: 24px;\n  border-radius: 16px;\n  text-align: center;\n  font-family: sans-serif;\n}\nh1 {\n  color: #4f46e5;\n}\nbutton {\n  background: #4f46e5;\n  color: white;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 8px;\n  cursor: pointer;\n}',
        starterJs: 'document.querySelector(".btn-saludo").addEventListener("click", () => {\n  alert("¡Hola desde tu código!");\n});',
        testFn: (doc) => {
            return doc.querySelector('h1') && doc.querySelector('p') && doc.querySelector('button.btn-saludo');
        },
        rewardXp: 40
    },
    {
        id: 'code-ch-2',
        title: 'Estilos CSS: Gradientes y Sombras',
        desc: 'Aplica a la clase .caja un fondo con linear-gradient y una sombra con box-shadow.',
        starterHtml: '<div class="caja">\n  <h2>Caja con Estilo</h2>\n</div>',
        starterCss: '.caja {\n  /* Agrega aquí tu linear-gradient y box-shadow */\n  padding: 30px;\n  color: white;\n  text-align: center;\n  border-radius: 20px;\n}',
        starterJs: '',
        testFn: (doc) => {
            const el = doc.querySelector('.caja');
            if (!el) return false;
            const style = doc.defaultView.getComputedStyle(el);
            return style.backgroundImage.includes('gradient') || style.boxShadow !== 'none';
        },
        rewardXp: 50
    },
    {
        id: 'code-ch-3',
        title: 'JavaScript: Contador Interactivo',
        desc: 'Programa el botón para incrementar el número dentro del span #contador con cada clic.',
        starterHtml: '<div style="text-align:center; font-family:sans-serif;">\n  <h2>Contador: <span id="contador">0</span></h2>\n  <button id="btnSumar">+1</button>\n</div>',
        starterCss: 'button { padding: 10px 24px; font-size: 1.2rem; cursor: pointer; }',
        starterJs: 'let count = 0;\nconst span = document.getElementById("contador");\ndocument.getElementById("btnSumar").addEventListener("click", () => {\n  count++;\n  span.textContent = count;\n});',
        testFn: (doc) => {
            const btn = doc.getElementById('btnSumar');
            const span = doc.getElementById('contador');
            if (!btn || !span) return false;
            btn.click();
            return parseInt(span.textContent) > 0;
        },
        rewardXp: 60
    }
];

function switchCodeEditorTab(tab) {
    playSound('click');
    currentCodeTab = tab;
    ['html', 'css', 'js'].forEach(t => {
        const btn = document.getElementById(`tabBtn${t.charAt(0).toUpperCase() + t.slice(1)}`);
        const area = document.getElementById(`codeEditor${t.charAt(0).toUpperCase() + t.slice(1)}`);
        if (btn) btn.classList.remove('active');
        if (area) area.style.display = 'none';
    });

    const activeBtn = document.getElementById(`tabBtn${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
    const activeArea = document.getElementById(`codeEditor${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
    if (activeBtn) activeBtn.classList.add('active');
    if (activeArea) {
        activeArea.style.display = 'block';
        activeArea.focus();
    }
}

function runLiveCode() {
    playSound('click');
    const htmlCode = document.getElementById('codeEditorHtml').value;
    const cssCode = document.getElementById('codeEditorCss').value;
    const jsCode = document.getElementById('codeEditorJs').value;
    const iframe = document.getElementById('codePreviewIframe');
    const consoleOutput = document.getElementById('ideConsoleOutput');

    if (consoleOutput) consoleOutput.innerHTML = '<i class="fas fa-terminal"></i> Consola lista.<br>';

    const combinedDoc = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <style>
                body { margin: 0; padding: 16px; font-family: sans-serif; }
                ${cssCode}
            </style>
        </head>
        <body>
            ${htmlCode}
            <script>
                // Interceptar console.log
                const _log = console.log;
                console.log = function(...args) {
                    _log.apply(console, args);
                    window.parent.postMessage({ type: 'LERNISY_CONSOLE_LOG', msg: args.join(' ') }, '*');
                };
                window.onerror = function(msg, url, line) {
                    window.parent.postMessage({ type: 'LERNISY_CONSOLE_ERROR', msg: msg + ' (Línea ' + line + ')' }, '*');
                };
                try {
                    ${jsCode}
                } catch(e) {
                    console.error(e);
                }
            <\/script>
        </body>
        </html>
    `;

    iframe.srcdoc = combinedDoc;

    // Ejecutar test de desafío si está activo
    if (activeCodeChallenge) {
        setTimeout(() => {
            try {
                const doc = iframe.contentDocument || iframe.contentWindow.document;
                if (activeCodeChallenge.testFn(doc)) {
                    playSound('correct');
                    launchConfetti();
                    addXP(activeCodeChallenge.rewardXp);
                    showNotif(`🎯 ¡Desafío completado! Has ganado +${activeCodeChallenge.rewardXp} XP.`);
                }
            } catch(e) {
                console.warn('Test validation error:', e);
            }
        }, 500);
    }
}

function reloadPreview() {
    runLiveCode();
}

function loadCodeTemplate(type) {
    playSound('click');
    if (type === 'web') {
        document.getElementById('codeEditorHtml').value = '<div class="card">\n  <h1>Mi Proyecto Web</h1>\n  <p>Construido con Lernisy Code.</p>\n  <button id="btnDemo">Haz clic aquí</button>\n</div>';
        document.getElementById('codeEditorCss').value = '.card {\n  max-width: 400px;\n  margin: 20px auto;\n  padding: 30px;\n  background: linear-gradient(135deg, #6366f1, #a855f7);\n  color: white;\n  border-radius: 20px;\n  box-shadow: 0 10px 25px rgba(99,102,241,0.3);\n  text-align: center;\n}\nbutton {\n  background: white;\n  color: #4f46e5;\n  font-weight: bold;\n  border: none;\n  padding: 12px 24px;\n  border-radius: 12px;\n  cursor: pointer;\n}';
        document.getElementById('codeEditorJs').value = 'document.getElementById("btnDemo").addEventListener("click", () => {\n  console.log("¡Botón presionado con éxito!");\n  alert("¡Hola desde Lernisy Code!");\n});';
    } else if (type === 'animation') {
        document.getElementById('codeEditorHtml').value = '<div class="pelota"></div>';
        document.getElementById('codeEditorCss').value = 'body {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 250px;\n  background: #0f172a;\n}\n.pelota {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: #00f0ff;\n  box-shadow: 0 0 20px #00f0ff;\n  animation: rebotar 1s infinite alternate ease-in-out;\n}\n@keyframes rebotar {\n  from { transform: translateY(-80px) scale(1, 1); }\n  to { transform: translateY(80px) scale(1.2, 0.8); }\n}';
        document.getElementById('codeEditorJs').value = '// La animación se ejecuta puramente con CSS\nconsole.log("Animación CSS en ejecución!");';
    }
    runLiveCode();
    showNotif(`Plantilla "${type.toUpperCase()}" cargada`);
}

function renderCodeChallenges() {
    const list = document.getElementById('codeChallengesList');
    if (!list) return;
    list.innerHTML = '';

    CODE_CHALLENGES.forEach((ch, idx) => {
        const card = document.createElement('div');
        card.className = 'code-challenge-card';
        card.innerHTML = `
            <div>
                <h4 style="font-size:1.02rem; margin-bottom:4px;"><i class="fas fa-terminal" style="color:var(--primary);"></i> Desafío ${idx + 1}: ${ch.title}</h4>
                <p style="font-size:0.85rem; color:var(--text-muted);">${ch.desc}</p>
            </div>
            <button class="back-btn" style="background:var(--primary-light); color:var(--primary); border-color:var(--primary);"><i class="fas fa-play"></i> Cargar (+${ch.rewardXp} XP)</button>
        `;
        card.onclick = () => loadChallenge(ch);
        list.appendChild(card);
    });
}

function loadChallenge(ch) {
    activeCodeChallenge = ch;
    document.getElementById('codeEditorHtml').value = ch.starterHtml;
    document.getElementById('codeEditorCss').value = ch.starterCss;
    document.getElementById('codeEditorJs').value = ch.starterJs;
    runLiveCode();
    showNotif(`Desafío cargado: "${ch.title}"`);
}

// Escuchar logs desde el iframe
window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'LERNISY_CONSOLE_LOG') {
        const consoleEl = document.getElementById('ideConsoleOutput');
        if (consoleEl) {
            consoleEl.innerHTML += `<span style="color:#4ade80;">> ${e.data.msg}</span><br>`;
            consoleEl.scrollTop = consoleEl.scrollHeight;
        }
    } else if (e.data && e.data.type === 'LERNISY_CONSOLE_ERROR') {
        const consoleEl = document.getElementById('ideConsoleOutput');
        if (consoleEl) {
            consoleEl.innerHTML += `<span style="color:#f43f5e;">✖ Error: ${e.data.msg}</span><br>`;
            consoleEl.scrollTop = consoleEl.scrollHeight;
        }
    }
});

// ==========================================================================
// 18. LERNISY IDIOMAS ENGINE (ESTILO DUOLINGO CON SPEECH SYNTHESIS)
// ==========================================================================
let currentLanguageTrack = 'en';
let duoHearts = 5;
let duoActiveUnit = null;
let duoCurrentExerciseIdx = 0;
let duoAssembledWords = [];

const DUO_CURRICULUM = {
    en: [
        {
            unitId: 'en-1',
            title: 'Saludos & Presentaciones',
            icon: '👋',
            exercises: [
                {
                    prompt: 'Good morning, how are you?',
                    target: 'Buenos días, ¿cómo estás?',
                    chips: ['Buenos', 'días,', '¿cómo', 'estás?', 'tarde', 'gracias', 'noche', 'amigo'],
                    correctSentence: 'Buenos días, ¿cómo estás?'
                },
                {
                    prompt: 'Nice to meet you, my name is Alex.',
                    target: 'Mucho gusto, mi nombre es Alex.',
                    chips: ['Mucho', 'gusto,', 'mi', 'nombre', 'es', 'Alex.', 'él', 'somos', 'bien'],
                    correctSentence: 'Mucho gusto, mi nombre es Alex.'
                }
            ]
        },
        {
            unitId: 'en-2',
            title: 'En el Café & Restaurante',
            icon: '☕',
            exercises: [
                {
                    prompt: 'I would like a cup of coffee with milk, please.',
                    target: 'Me gustaría una taza de café con leche, por favor.',
                    chips: ['Me', 'gustaría', 'una', 'taza', 'de', 'café', 'con', 'leche,', 'por', 'favor.', 'té', 'azúcar'],
                    correctSentence: 'Me gustaría una taza de café con leche, por favor.'
                }
            ]
        },
        {
            unitId: 'en-3',
            title: 'Viajes & Direcciones',
            icon: '✈️',
            exercises: [
                {
                    prompt: 'Where is the train station?',
                    target: '¿Dónde está la estación de tren?',
                    chips: ['¿Dónde', 'está', 'la', 'estación', 'de', 'tren?', 'hotel', 'aeropuerto', 'lejos'],
                    correctSentence: '¿Dónde está la estación de tren?'
                }
            ]
        },
        {
            unitId: 'en-4',
            title: 'Conversación Diaria',
            icon: '💬',
            exercises: [
                {
                    prompt: 'What are you doing this weekend?',
                    target: '¿Qué vas a hacer este fin de semana?',
                    chips: ['¿Qué', 'vas', 'a', 'hacer', 'este', 'fin', 'de', 'semana?', 'mañana', 'ayer'],
                    correctSentence: '¿Qué vas a hacer este fin de semana?'
                }
            ]
        }
    ],
    fr: [
        {
            unitId: 'fr-1',
            title: 'Salutations & Présentation',
            icon: '🥐',
            exercises: [
                {
                    prompt: 'Bonjour, comment allez-vous?',
                    target: 'Buenos días, ¿cómo está usted?',
                    chips: ['Buenos', 'días,', '¿cómo', 'está', 'usted?', 'noche', 'bien'],
                    correctSentence: 'Buenos días, ¿cómo está usted?'
                }
            ]
        }
    ],
    pt: [
        {
            unitId: 'pt-1',
            title: 'Cumprimentos & Dia a Dia',
            icon: '🌴',
            exercises: [
                {
                    prompt: 'Bom dia, tudo bem com você?',
                    target: 'Buenos días, ¿todo bien contigo?',
                    chips: ['Buenos', 'días,', '¿todo', 'bien', 'contigo?', 'tarde', 'hola'],
                    correctSentence: 'Buenos días, ¿todo bien contigo?'
                }
            ]
        }
    ]
};

function changeLanguageTrack(lang) {
    currentLanguageTrack = lang;
    renderDuoPath();
}

function speakText(text, lang) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        const langCodes = { en: 'en-US', fr: 'fr-FR', pt: 'pt-BR' };
        utter.lang = langCodes[lang || currentLanguageTrack] || 'en-US';
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
    }
}

function speakCurrentTargetSentence() {
    const text = document.getElementById('duoTargetSentence').textContent;
    speakText(text, currentLanguageTrack);
}

function renderDuoPath() {
    const container = document.getElementById('duoPathContainer');
    if (!container) return;
    container.innerHTML = '';

    const units = DUO_CURRICULUM[currentLanguageTrack] || [];
    units.forEach((unit, idx) => {
        const node = document.createElement('div');
        node.className = 'duo-node-item';
        node.innerHTML = `
            <div class="duo-node-circle">
                <span>${unit.icon}</span>
                <span class="duo-node-crown"><i class="fas fa-crown"></i></span>
            </div>
            <div class="duo-node-title">Unidad ${idx + 1}: ${unit.title}</div>
        `;
        node.onclick = () => startDuoUnit(unit);
        container.appendChild(node);
    });

    updateDuoHUD();
}

function updateDuoHUD() {
    const heartsWrap = document.getElementById('duoHeartsContainer');
    if (heartsWrap) {
        heartsWrap.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('i');
            heart.className = i < duoHearts ? 'fas fa-heart' : 'far fa-heart';
            heartsWrap.appendChild(heart);
        }
    }
}

function startDuoUnit(unit) {
    duoActiveUnit = unit;
    duoCurrentExerciseIdx = 0;
    document.getElementById('duoPathContainer').style.display = 'none';
    document.getElementById('duoExerciseCard').style.display = 'block';
    renderDuoExercise();
}

function exitLanguageExercise() {
    document.getElementById('duoExerciseCard').style.display = 'none';
    document.getElementById('duoPathContainer').style.display = 'flex';
}

function renderDuoExercise() {
    if (!duoActiveUnit) return;
    if (duoCurrentExerciseIdx >= duoActiveUnit.exercises.length) {
        // Unidad completada
        playSound('levelup');
        launchConfetti();
        addXP(60);
        showNotif('🏆 ¡Unidad de Idiomas completada! +60 XP');
        exitLanguageExercise();
        return;
    }

    const ex = duoActiveUnit.exercises[duoCurrentExerciseIdx];
    document.getElementById('duoTargetSentence').textContent = ex.prompt;
    speakText(ex.prompt, currentLanguageTrack);

    const assembly = document.getElementById('duoAssemblyArea');
    const bank = document.getElementById('duoWordBank');
    const feed = document.getElementById('duoExerciseFeedback');
    const checkBtn = document.getElementById('duoCheckBtn');

    if (assembly) assembly.innerHTML = '';
    if (bank) bank.innerHTML = '';
    if (feed) feed.style.display = 'none';
    if (checkBtn) checkBtn.disabled = false;

    duoAssembledWords = [];

    // Renderizar chips desordenados
    const shuffledChips = [...ex.chips].sort(() => Math.random() - 0.5);
    shuffledChips.forEach((chipText, chipIdx) => {
        const chip = document.createElement('div');
        chip.className = 'duo-word-chip';
        chip.textContent = chipText;
        chip.dataset.idx = chipIdx;
        chip.onclick = () => selectWordChip(chip, chipText);
        bank.appendChild(chip);
    });
}

function selectWordChip(chipEl, word) {
    playSound('click');
    chipEl.classList.add('used');

    const assembly = document.getElementById('duoAssemblyArea');
    const assembledChip = document.createElement('div');
    assembledChip.className = 'duo-word-chip';
    assembledChip.textContent = word;
    assembledChip.onclick = () => {
        // Regresar palabra al banco
        playSound('click');
        assembledChip.remove();
        chipEl.classList.remove('used');
        const idx = duoAssembledWords.indexOf(word);
        if (idx !== -1) duoAssembledWords.splice(idx, 1);
    };

    assembly.appendChild(assembledChip);
    duoAssembledWords.push(word);
}

function checkDuoSentence() {
    if (!duoActiveUnit) return;
    const ex = duoActiveUnit.exercises[duoCurrentExerciseIdx];
    const userSentence = duoAssembledWords.join(' ').trim();
    const feed = document.getElementById('duoExerciseFeedback');
    const checkBtn = document.getElementById('duoCheckBtn');

    if (userSentence === ex.correctSentence.trim()) {
        playSound('correct');
        feed.className = 'quiz-feedback show-correct';
        feed.innerHTML = `🎉 ¡Excelente! Traducción exacta: <strong>${ex.correctSentence}</strong>`;
        feed.style.display = 'block';
        addXP(15);
        if (checkBtn) checkBtn.disabled = true;

        setTimeout(() => {
            duoCurrentExerciseIdx++;
            renderDuoExercise();
        }, 1500);
    } else {
        playSound('wrong');
        duoHearts = Math.max(0, duoHearts - 1);
        updateDuoHUD();
        feed.className = 'quiz-feedback show-wrong';
        feed.innerHTML = `⚠️ Respuesta incorrecta.<br>Solución correcta: <strong>${ex.correctSentence}</strong>`;
        feed.style.display = 'block';

        if (duoHearts <= 0) {
            alert('¡Te has quedado sin vidas! Practica para recargar corazones.');
            duoHearts = 5;
            updateDuoHUD();
            exitLanguageExercise();
        }
    }
}

// ==========================================================================
// 19. LERNISY CLASSROOM ENGINE (GOOGLE CLASSROOM STYLE)
// ==========================================================================


// ==========================================================================
// 20. LERNISY FLASH / MICRO-LEARNING (MIMO STYLE)
// ==========================================================================
const MICRO_CARDS = [
    {
        category: 'science',
        badge: 'Ciencia en 60s',
        title: 'El misterio de los Agujeros Negros',
        content: 'Un agujero negro es una región del espacio donde la concentración de masa es tan inmensa que genera un campo gravitatorio tal que ninguna partícula material, ni siquiera la luz, puede escapar de ella.',
        question: '¿Puede la luz escapar de un agujero negro una vez cruzado el horizonte de sucesos?',
        options: ['Sí, fácilmente', 'No, nada puede escapar', 'Solo la luz azul'],
        ans: 1,
        explanation: 'La velocidad de escape supera a la de la luz (300.000 km/s).'
    },
    {
        category: 'tech',
        badge: 'Tech en 60s',
        title: '¿Cómo aprende una Red Neuronal Artificial?',
        content: 'Inspiradas en el cerebro humano, las redes neuronales ajustan millones de pesos matemáticos mediante un proceso llamado "retropropagación" (backpropagation), reduciendo el error en cada intento.',
        question: '¿Cómo se llama el proceso de ajuste de pesos matemáticos para reducir el error?',
        options: ['Retropropagación', 'Criptografía', 'Indexación'],
        ans: 0,
        explanation: 'La retropropagación calcula el gradiente del error para corregir los pesos.'
    },
    {
        category: 'study',
        badge: 'Hacks de Estudio',
        title: 'El Efecto Zeigárnik',
        content: 'Nuestra mente recuerda un 90% mejor las tareas incompletas o interrumpidas que las ya terminadas. Si empiezas una tarea aunque sea por 5 minutos, tu cerebro creará una tensión psicológica que te impulsará a terminarla.',
        question: '¿Qué tipo de tareas recuerda con mayor facilidad nuestro cerebro según Zeigárnik?',
        options: ['Tareas terminadas', 'Tareas incompletas o interrumpidas', 'Tareas que nunca vio'],
        ans: 1,
        explanation: 'El cerebro mantiene activa la memoria de trabajo de lo no finalizado.'
    }
];

let activeMicroIdx = 0;
let currentMicroFilter = 'all';

function renderMicroCard() {
    const filtered = currentMicroFilter === 'all' ? MICRO_CARDS : MICRO_CARDS.filter(c => c.category === currentMicroFilter);
    if (filtered.length === 0) return;

    if (activeMicroIdx >= filtered.length) activeMicroIdx = 0;
    if (activeMicroIdx < 0) activeMicroIdx = filtered.length - 1;

    const card = filtered[activeMicroIdx];

    document.getElementById('microCardBadge').textContent = card.badge;
    document.getElementById('microCardTitle').textContent = card.title;
    document.getElementById('microCardContent').textContent = card.content;
    document.getElementById('microQuestionText').textContent = card.question;
    document.getElementById('microCounterText').textContent = `${activeMicroIdx + 1} / ${filtered.length}`;

    const optsBox = document.getElementById('microOptionsBox');
    const feed = document.getElementById('microFeedback');
    optsBox.innerHTML = '';
    if (feed) feed.style.display = 'none';

    card.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'challenge-opt-btn';
        btn.textContent = opt;
        btn.onclick = () => {
            optsBox.querySelectorAll('button').forEach(b => b.disabled = true);
            if (idx === card.ans) {
                playSound('correct');
                btn.style.background = '#dcfce7';
                btn.style.borderColor = '#16a34a';
                addXP(15);
                if (feed) {
                    feed.className = 'quiz-feedback show-correct';
                    feed.textContent = `¡Correcto! +15 XP. ${card.explanation}`;
                    feed.style.display = 'block';
                }
            } else {
                playSound('wrong');
                btn.style.background = '#ffe4e6';
                btn.style.borderColor = '#e11d48';
                if (feed) {
                    feed.className = 'quiz-feedback show-wrong';
                    feed.textContent = `Incorrecto. ${card.explanation}`;
                    feed.style.display = 'block';
                }
            }
        };
        optsBox.appendChild(btn);
    });

    // Renderizar dots
    const dotsBox = document.getElementById('microDotsContainer');
    dotsBox.innerHTML = '';
    filtered.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `micro-dot ${i === activeMicroIdx ? 'active' : ''}`;
        dot.onclick = () => {
            activeMicroIdx = i;
            renderMicroCard();
        };
        dotsBox.appendChild(dot);
    });
}

function nextMicroCard() {
    playSound('click');
    activeMicroIdx++;
    renderMicroCard();
}

function prevMicroCard() {
    playSound('click');
    activeMicroIdx--;
    renderMicroCard();
}

function filterMicroCategory(cat, btn) {
    currentMicroFilter = cat;
    activeMicroIdx = 0;
    document.querySelectorAll('#micro-screen .game-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderMicroCard();
}

// ==========================================================================
// 21. FIRESTORE DATABASE & PERFILES CON NICKNAMES (LERNISY_USUARIOS)
// ==========================================================================
const firebaseConfig = {
    apiKey: "AIzaSyBxa8FpztLsqKXFjNJoZtHhiWL8GRnfhyI",
    authDomain: "nibecar-cofeben.firebaseapp.com",
    databaseURL: "https://nibecar-cofeben-default-rtdb.firebaseio.com",
    projectId: "nibecar-cofeben",
    storageBucket: "nibecar-cofeben.firebasestorage.app",
    messagingSenderId: "88879103859",
    appId: "1:88879103859:web:dab2b6382e72e90201cf06",
    measurementId: "G-5JFCKEP88V"
};

let firestoreDb = null;

function initFirestore() {
    try {
        if (typeof firebase !== 'undefined') {
            if (!firebase.apps || !firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
            }
            if (typeof firebase.firestore === 'function') {
                firestoreDb = firebase.firestore();
                console.log("🔥 Cloud Firestore conectado exitosamente en Lernisy.");
            }

            // Escuchar cambios de autenticación
            if (typeof firebase.auth === 'function') {
                firebase.auth().onAuthStateChanged((user) => {
                    if (user) {
                        currentUser = {
                            displayName: user.displayName || user.email.split('@')[0],
                            email: user.email,
                            uid: user.uid,
                            photoURL: user.photoURL
                        };
                        userProfile.uid = user.uid;
                        userProfile.email = user.email;
                        if (user.displayName) userProfile.name = user.displayName;
                        loadProfileFromCloud();
                    }
                });
            }
        }
    } catch(e) {
        console.warn("Firestore initialization notice:", e);
    }
}

// Perfil de Usuario en Memoria y LocalStorage
let userProfile = {
    nickname: 'estudiante_' + Math.floor(100 + Math.random() * 900),
    name: 'Estudiante Aprendiz',
    role: 'Estudiante', // 'Estudiante' | 'Particular' | 'Profesor'
    verified: false,
    avatar: '🎓',
    bio: 'Aprendiendo en Lernisy',
    uid: null,
    email: null
};

function loadUserProfile() {
    try {
        const saved = localStorage.getItem('lernisyUserProfile');
        if (saved) {
            userProfile = Object.assign(userProfile, JSON.parse(saved));
        } else {
            // Verificar si hay usuario en currentUser de login
            const currentAuth = localStorage.getItem('currentUser');
            if (currentAuth) {
                const u = JSON.parse(currentAuth);
                if (u.name) userProfile.name = u.name;
                if (u.email) {
                    userProfile.email = u.email;
                    userProfile.nickname = u.email.split('@')[0].replace(/[^a-zA-Z0-9_]/g, '');
                }
                if (u.role === 'admin' || u.role === 'profesor') {
                    userProfile.role = 'Profesor';
                    userProfile.verified = true;
                }
            }
        }
    } catch(e) {
        console.error(e);
    }
    updateProfileUI();
}

function saveUserProfileLocally() {
    try {
        localStorage.setItem('lernisyUserProfile', JSON.stringify(userProfile));
        localStorage.setItem('lernisyNickname', userProfile.nickname);
    } catch(e) {
        console.error(e);
    }
}

async function saveProfileToFirestore() {
    saveUserProfileLocally();
    updateProfileUI();

    const syncEl = document.getElementById('firestoreSyncStatus');
    if (syncEl) syncEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando en la nube...';

    if (!firestoreDb) {
        if (syncEl) syncEl.innerHTML = '<i class="fas fa-check"></i> Guardado Localmente';
        return;
    }

    const payload = {
        nickname: userProfile.nickname,
        name: userProfile.name,
        role: userProfile.role,
        verified: userProfile.verified,
        avatar: userProfile.avatar,
        bio: userProfile.bio,
        email: userProfile.email || '',
        uid: userProfile.uid || '',
        xp: userStats.xp || 0,
        level: userStats.level || 1,
        streak: userStats.streak || 1,
        completedClasses: userStats.completedClasses || [],
        unlockedBadges: userStats.unlockedBadges || [],
        updatedAt: firebase.firestore.FieldValue ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
    };

    try {
        // Guardar en la colección primaria lernisy_usuarios
        await firestoreDb.collection('lernisy_usuarios').doc(userProfile.nickname.toLowerCase()).set(payload, { merge: true });

        // Guardar en la colección secundaria lernist-usuarios
        await firestoreDb.collection('lernist-usuarios').doc(userProfile.nickname.toLowerCase()).set(payload, { merge: true });

        console.log("☁️ Perfil sincronizado en Firestore: lernisy_usuarios y lernist-usuarios.");
        if (syncEl) syncEl.innerHTML = '<i class="fas fa-cloud-check" style="color:var(--accent-emerald);"></i> Sincronizado en la Nube';
        showNotif('¡Perfil y progreso guardados en Firestore!');
    } catch(err) {
        console.warn("Firestore save warning:", err);
        if (syncEl) syncEl.innerHTML = '<i class="fas fa-check"></i> Guardado Local';
    }
}

async function loadProfileFromCloud() {
    if (!firestoreDb || !userProfile.nickname) return;
    try {
        const doc = await firestoreDb.collection('lernisy_usuarios').doc(userProfile.nickname.toLowerCase()).get();
        if (doc.exists) {
            const data = doc.data();
            if (data.name) userProfile.name = data.name;
            if (data.role) userProfile.role = data.role;
            if (data.verified !== undefined) userProfile.verified = data.verified;
            if (data.avatar) userProfile.avatar = data.avatar;
            if (data.bio) userProfile.bio = data.bio;
            if (data.xp && data.xp > userStats.xp) {
                userStats.xp = data.xp;
                userStats.level = data.level || Math.floor(data.xp / 100) + 1;
                saveUserStats();
                updateGamificationUI();
            }
            saveUserProfileLocally();
            updateProfileUI();
        }
    } catch(e) {
        console.warn("Firestore load notice:", e);
    }
}

function updateProfileUI() {
    const pName = document.getElementById('profileName');
    const pNick = document.getElementById('profileNickname');
    const pRole = document.getElementById('profileRole');
    const pBadge = document.getElementById('profileVerifiedBadge');
    const pBio = document.getElementById('profileBio');
    const pAvatar = document.getElementById('profileAvatarText');
    const hAvatar = document.getElementById('avatarDisplay');
    const hName = document.getElementById('settingsUserName');
    const hRole = document.getElementById('settingsUserRole');

    if (pName) pName.textContent = userProfile.name;
    if (pNick) pNick.textContent = '@' + userProfile.nickname;

    if (pRole) {
        pRole.textContent = userProfile.role;
        pRole.className = `role-pill ${userProfile.role.toLowerCase()}`;
    }

    if (pBadge) {
        if (userProfile.verified) {
            pBadge.style.display = 'inline-flex';
            pBadge.className = `verified-badge verified-${userProfile.role.toLowerCase()}`;
            pBadge.innerHTML = `<i class="fas fa-check-circle"></i> ${userProfile.role} Verificado`;
        } else {
            pBadge.style.display = 'none';
        }
    }

    if (pBio) pBio.textContent = userProfile.bio || 'Explorando el conocimiento en Lernisy';
    if (pAvatar) pAvatar.textContent = userProfile.avatar || '🎓';
    if (hAvatar) hAvatar.textContent = userProfile.avatar || '🎓';
    if (hName) hName.textContent = userProfile.name;
    if (hRole) hRole.textContent = `${userProfile.role} (@${userProfile.nickname})`;

    // Sincronizar Sidebar Desktop
    const sAvatar = document.getElementById('sidebarUserAvatar');
    const sNick = document.getElementById('sidebarUserNick');
    const sRole = document.getElementById('sidebarUserRole');
    const sVerified = document.getElementById('sidebarUserVerified');

    if (sAvatar) sAvatar.textContent = userProfile.avatar || '🎓';
    if (sNick) sNick.textContent = '@' + userProfile.nickname;
    if (sRole) sRole.textContent = userProfile.role;
    if (sVerified) sVerified.style.display = userProfile.verified ? 'inline-block' : 'none';
}

function toggleMobileMenu() {
    const sidebar = document.getElementById('appSidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
        const btnClose = document.getElementById('btnCloseSidebar');
        if (btnClose) btnClose.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    }
}

// Modal de Edición de Perfil
const AVATAR_SELECTION = ['🎓', '🧠', '🚀', '🔬', '⚡', '🦉', '🦁', '🦊', '💻', '🎨', '🌟', '🌍'];
let selectedModalAvatar = '🎓';

function openProfileEditModal() {
    playSound('click');
    const modal = document.getElementById('profileEditModal');
    if (!modal) return;

    document.getElementById('editNicknameInput').value = userProfile.nickname || '';
    document.getElementById('editNameInput').value = userProfile.name || '';
    document.getElementById('editRoleSelect').value = userProfile.role || 'Estudiante';
    document.getElementById('editVerifiedCheckbox').checked = !!userProfile.verified;
    document.getElementById('editBioInput').value = userProfile.bio || '';

    selectedModalAvatar = userProfile.avatar || '🎓';
    renderAvatarModalOptions();

    modal.style.display = 'flex';
}

function closeProfileEditModal() {
    const modal = document.getElementById('profileEditModal');
    if (modal) modal.style.display = 'none';
}

function renderAvatarModalOptions() {
    const box = document.getElementById('modalAvatarOptions');
    if (!box) return;
    box.innerHTML = '';

    AVATAR_SELECTION.forEach(emoji => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'back-btn';
        btn.style.fontSize = '1.3rem';
        btn.style.padding = '6px 10px';
        if (emoji === selectedModalAvatar) {
            btn.style.borderColor = 'var(--primary)';
            btn.style.background = 'var(--primary-light)';
        }
        btn.textContent = emoji;
        btn.onclick = () => {
            playSound('click');
            selectedModalAvatar = emoji;
            renderAvatarModalOptions();
        };
        box.appendChild(btn);
    });
}

function handleRoleSelectChange() {
    const role = document.getElementById('editRoleSelect').value;
    const verifiedCheck = document.getElementById('editVerifiedCheckbox');
    if (role === 'Profesor' && verifiedCheck) {
        // Sugerir verificación automática para docentes
        verifiedCheck.checked = true;
    }
}

function handleSaveProfileFirestore(e) {
    e.preventDefault();
    const rawNick = document.getElementById('editNicknameInput').value.trim().replace(/^@/, '');
    const cleanNick = rawNick.toLowerCase().replace(/[^a-z0-9_]/g, '');

    if (cleanNick.length < 3) {
        return alert('El nickname debe tener al menos 3 caracteres alfanuméricos.');
    }

    userProfile.nickname = cleanNick;
    userProfile.name = document.getElementById('editNameInput').value.trim();
    userProfile.role = document.getElementById('editRoleSelect').value;
    userProfile.verified = document.getElementById('editVerifiedCheckbox').checked;
    userProfile.avatar = selectedModalAvatar;
    userProfile.bio = document.getElementById('editBioInput').value.trim();

    closeProfileEditModal();
    saveProfileToFirestore();
}


// ==========================================================================
// 22. SISTEMA PROFESIONAL DE AULAS PRIVADAS & BANCO DE EXÁMENES (v4.0)
// ==========================================================================

// --- BANCO DE EXÁMENES Y ACTIVIDADES ---
const BANCO_EXAMENES = [
    {
        id: 'exam-alg-1',
        title: 'Examen Oficial de Álgebra y Ecuaciones Cuadráticas',
        subject: 'Matemática',
        grade: 'Secundaria 4°',
        type: 'oficial',
        author: 'Comité Académico Lernisy',
        verified: true,
        durationMin: 20,
        desc: 'Evaluación integral sobre resolución de ecuaciones de 2° grado, discriminante, vértice de la parábola y factorización.',
        questions: [
            {
                q: 'En la ecuación cuadrática ax² + bx + c = 0, ¿qué indica un discriminante (Δ = b² - 4ac) estrictamente positivo (Δ > 0)?',
                options: [
                    'Que la ecuación no tiene soluciones reales.',
                    'Que la ecuación tiene dos soluciones reales y distintas.',
                    'Que la ecuación tiene una única solución real doble.',
                    'Que el vértice de la parábola está siempre en el origen (0,0).'
                ],
                correct: 1,
                explanation: 'Cuando Δ > 0, la raíz cuadrada en la fórmula general √Δ produce dos valores reales distintos (uno sumando y otro restando).'
            },
            {
                q: '¿Cuáles son las soluciones reales de la ecuación x² - 5x + 6 = 0?',
                options: [
                    'x = 1 y x = 6',
                    'x = -2 y x = -3',
                    'x = 2 y x = 3',
                    'x = -1 y x = 5'
                ],
                correct: 2,
                explanation: 'Factorizando obtenemos (x - 2)(x - 3) = 0, por lo tanto las raíces son x₁ = 2 y x₂ = 3.'
            },
            {
                q: '¿Cuál es la coordenada X del vértice de la parábola dada por f(x) = 2x² - 8x + 3?',
                options: [
                    'x = 2',
                    'x = -2',
                    'x = 4',
                    'x = 1'
                ],
                correct: 0,
                explanation: 'La coordenada del vértice se calcula como xv = -b / (2a) = -(-8) / (2 * 2) = 8 / 4 = 2.'
            },
            {
                q: 'Si una parábola abre hacia abajo, ¿cuál es el signo de su coeficiente principal a?',
                options: [
                    'a > 0 (positivo)',
                    'a < 0 (negativo)',
                    'a = 0',
                    'El signo depende exclusivamente de c'
                ],
                correct: 1,
                explanation: 'En f(x) = ax² + bx + c, si a < 0 la parábola es cóncava hacia abajo y su vértice representa el punto máximo.'
            },
            {
                q: '¿Qué valor debe tener k para que la ecuación x² - 6x + k = 0 tenga una única solución real doble?',
                options: [
                    'k = 12',
                    'k = 36',
                    'k = 9',
                    'k = 6'
                ],
                correct: 2,
                explanation: 'Para raíz doble, Δ = 0 -> (-6)² - 4(1)(k) = 0 -> 36 - 4k = 0 -> 4k = 36 -> k = 9.'
            }
        ]
    },
    {
        id: 'exam-fis-1',
        title: 'Evaluación Oficial de Dinámica y Leyes de Newton',
        subject: 'Física',
        grade: 'Secundaria 3° / 4°',
        type: 'oficial',
        author: 'Dra. Vega · Cátedra de Física',
        verified: true,
        durationMin: 20,
        desc: 'Evaluación de principios mecánicos: inercia, principio de masa (F = m·a), pares de acción-reacción y fuerzas de rozamiento.',
        questions: [
            {
                q: 'Según la Primera Ley de Newton (Principio de Inercia), un cuerpo sobre el cual la fuerza neta es cero:',
                options: [
                    'Necesariamente debe estar completamente quieto.',
                    'Acelera uniformemente en la dirección del movimiento.',
                    'Permanece en reposo o con velocidad constante en línea recta.',
                    'Pierde masa progresivamente con el tiempo.'
                ],
                correct: 2,
                explanation: 'Si ∑F = 0, no hay aceleración (a = 0), por lo que el cuerpo permanece en reposo o continúa en MRU indefinidamente.'
            },
            {
                q: 'Si se aplica una fuerza neta constante de 40 N sobre un bloque de 8 kg, ¿cuál es su aceleración resultante?',
                options: [
                    '5 m/s²',
                    '0.2 m/s²',
                    '320 m/s²',
                    '9.8 m/s²'
                ],
                correct: 0,
                explanation: 'Por la 2° Ley de Newton: F = m · a  ->  a = F / m = 40 N / 8 kg = 5 m/s².'
            },
            {
                q: 'Respecto a las fuerzas de Acción y Reacción (3° Ley de Newton), ¿por qué NO se anulan entre sí?',
                options: [
                    'Porque tienen diferentes intensidades.',
                    'Porque se aplican sobre cuerpos diferentes.',
                    'Porque ocurren en momentos de tiempo distintos.',
                    'Porque la gravedad absorbe una de ellas.'
                ],
                correct: 1,
                explanation: 'El par acción-reacción siempre actúa sobre dos cuerpos distintos: el cuerpo A ejerce fuerza sobre B y B sobre A.'
            },
            {
                q: '¿Cuál es la diferencia física entre masa y peso?',
                options: [
                    'Son exactamente lo mismo, solo cambia la unidad en el sistema imperial.',
                    'La masa es una fuerza en Newtons y el peso es la cantidad de materia en kg.',
                    'La masa es una propiedad escalar invariante (kg) y el peso es la fuerza gravitacional que actúa sobre ella (N).',
                    'El peso permanece constante en cualquier planeta, la masa no.'
                ],
                correct: 2,
                explanation: 'La masa (kg) no varía de planeta en planeta; el peso es P = m · g y depende de la aceleración gravitatoria local.'
            },
            {
                q: 'Un bloque reposa en un plano horizontal rugoso. Si se empuja con 10 N y no se mueve, ¿cuál es el valor de la fuerza de rozamiento estático?',
                options: [
                    '0 N',
                    'Exactamente 10 N en sentido opuesto al empuje.',
                    '9.8 N en dirección vertical.',
                    'El coeficiente μ multiplicado por el peso.'
                ],
                correct: 1,
                explanation: 'Dado que no hay movimiento (equilibrio estático, a = 0), la fuerza de rozamiento estático iguala exactamente a la fuerza aplicada.'
            }
        ]
    },
    {
        id: 'exam-prog-1',
        title: 'Examen Oficial de Algoritmos y Estructuras de Datos',
        subject: 'Programación',
        grade: 'Universidad / Técnico',
        type: 'oficial',
        author: 'Lic. Nibecar · Departamento de Sistemas',
        verified: true,
        durationMin: 25,
        desc: 'Complejidad temporal Big O, ordenamiento, pilas (LIFO), colas (FIFO), recursión y arreglos dinámicos.',
        questions: [
            {
                q: '¿Cuál es la complejidad temporal en el peor caso para buscar un elemento en una lista desordenada de N elementos?',
                options: [
                    'O(1)',
                    'O(log N)',
                    'O(N)',
                    'O(N²)'
                ],
                correct: 2,
                explanation: 'En una lista desordenada se debe examinar cada elemento uno por uno (búsqueda lineal), lo cual toma tiempo proporcional a N.'
            },
            {
                q: '¿Qué estructura de datos opera bajo el principio LIFO (Last In, First Out)?',
                options: [
                    'Cola (Queue)',
                    'Pila (Stack)',
                    'Árbol binario',
                    'Grafo dirigido'
                ],
                correct: 1,
                explanation: 'La Pila (Stack) es LIFO: el último elemento ingresado (push) es el primero en ser retirado (pop).'
            },
            {
                q: '¿Cuál es la condición indispensable para que una función recursiva no cause un desbordamiento de pila (Stack Overflow)?',
                options: [
                    'Tener al menos dos bucles for en su interior.',
                    'Tener un caso base bien definido que detenga la recursión.',
                    'Retornar siempre un valor de tipo booleano.',
                    'Estar declarada dentro de una clase pública.'
                ],
                correct: 1,
                explanation: 'El caso base evita llamadas infinitas retornando un valor sin volver a llamar a la función.'
            },
            {
                q: 'En JavaScript, ¿qué diferencia principal existe entre == y ===?',
                options: [
                    '== realiza coerción de tipos; === compara valor y tipo sin convertir.',
                    '=== solo se utiliza para números enteros.',
                    '== es más rápido y moderno que ===.',
                    'No hay diferencia alguna.'
                ],
                correct: 0,
                explanation: 'El operador de estricta igualdad === no realiza coerción implícita de tipos (ej: 0 === false es falso).'
            },
            {
                q: '¿Cuál es la complejidad promedio del algoritmo Quicksort?',
                options: [
                    'O(N log N)',
                    'O(N²)',
                    'O(N)',
                    'O(log N)'
                ],
                correct: 0,
                explanation: 'En el caso promedio y mejor caso, Quicksort divide la entrada a la mitad en cada paso recursivo logrando O(N log N).'
            }
        ]
    },
    {
        id: 'exam-lengua-1',
        title: 'Examen Oficial de Comprensión Lectora y Sintaxis',
        subject: 'Lengua',
        grade: 'Secundaria 4° / 5°',
        type: 'oficial',
        author: 'Prof. Morales · Letras y Comunicación',
        verified: true,
        durationMin: 15,
        desc: 'Análisis sintáctico de oraciones compuestas, conectores discursivos, identificación de tesis y figuras retóricas.',
        questions: [
            {
                q: 'En la oración "A pesar de la copiosa lluvia, los científicos concluyeron la expedición", el conector "a pesar de" es de tipo:',
                options: [
                    'Causal',
                    'Consecutivo',
                    'Concesivo',
                    'Temporal'
                ],
                correct: 2,
                explanation: 'Los conectores concesivos (a pesar de, aunque, si bien) introducen un obstáculo o dificultad que no impide el cumplimiento de la acción principal.'
            },
            {
                q: 'En el análisis sintáctico de "Los alumnos entregaron sus proyectos al profesor", ¿qué función cumple "al profesor"?',
                options: [
                    'Objeto Directo (OD)',
                    'Objeto Indirecto (OI)',
                    'Complemento Circunstancial de Modo',
                    'Sujeto Paciente'
                ],
                correct: 1,
                explanation: '"Al profesor" responde a ¿a quién? y se puede pronominalizar por "les": "Los alumnos les entregaron sus proyectos". Es OI.'
            },
            {
                q: '¿Cuál de las siguientes palabras lleva tilde por regla de hiato acentual (vocal cerrada tónica + vocal abierta)?',
                options: [
                    'Cántaro',
                    'País',
                    'Canción',
                    'Árbol'
                ],
                correct: 1,
                explanation: 'En "país" hay hiato acentual: la vocal cerrada "í" tiene el acento sobre la vocal abierta "a", por lo que se tilda rompiendo el diptongo.'
            },
            {
                q: 'En un texto argumentativo, ¿qué es la "tesis"?',
                options: [
                    'Una lista de datos estadísticos sin opinión.',
                    'La postura o proposición que el autor sostiene y defiende mediante argumentos.',
                    'El resumen bibliográfico de las fuentes consultadas.',
                    'La primera pregunta retórica del texto.'
                ],
                correct: 1,
                explanation: 'La tesis es la idea central, punto de vista o postura que el emisor busca validar a lo largo de su argumentación.'
            }
        ]
    },
    {
        id: 'exam-com-frac',
        title: 'Taller Práctico de Fracciones y Porcentajes',
        subject: 'Matemática',
        grade: 'Secundaria 1° / 2°',
        type: 'comunidad',
        author: '@prof_garcia',
        verified: true,
        durationMin: 15,
        desc: 'Actividad comunitaria para afianzar operaciones combinadas con fracciones, simplificación y equivalencias decimales.',
        questions: [
            {
                q: '¿Cuál es el resultado simplificado de sumar 2/3 + 3/4?',
                options: ['5/7', '17/12', '5/12', '12/17'],
                correct: 1,
                explanation: 'El MCM entre 3 y 4 es 12. (8 + 9) / 12 = 17/12.'
            },
            {
                q: '¿A qué fracción irreducible equivale el 25%?',
                options: ['1/2', '1/4', '2/5', '1/5'],
                correct: 1,
                explanation: '25% = 25/100 = 1/4 simplificando por 25.'
            },
            {
                q: 'Si una remera cuesta $8000 y tiene un descuento del 15%, ¿cuánto se paga finalmente?',
                options: ['$6800', '$7200', '$6500', '$7000'],
                correct: 0,
                explanation: 'El 15% de 8000 es 1200. $8000 - $1200 = $6800.'
            }
        ]
    }
];

// --- AULAS PRIVADAS DATA ---
let privateAulas = [];
let activeAula = null;

let currentExamSession = null;

// Cargar Aulas desde LocalStorage / Cloud
function loadSavedAulas() {
    try {
        const saved = localStorage.getItem('lernisyPrivateAulas');
        if (saved) {
            privateAulas = JSON.parse(saved);
        }
    } catch(e) {
        console.warn(e);
    }
}

function saveAulasState() {
    try {
        localStorage.setItem('lernisyPrivateAulas', JSON.stringify(privateAulas));
        if (firestoreDb) {
            // Sincronizar en Firestore bajo coleccion lernisy_aulas
            privateAulas.forEach(a => {
                firestoreDb.collection('lernisy_aulas').doc(a.code).set(a, { merge: true }).catch(console.warn);
            });
        }
    } catch(e) {
        console.warn(e);
    }
}

// --- RENDERIZADO DE AULAS PRIVADAS ---
function renderAulasView() {
    const grid = document.getElementById('aulasListGrid');
    if (!grid) return;
    grid.innerHTML = '';

    loadSavedAulas();

    if (privateAulas.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1; background:var(--bg-card); border:1px dashed var(--border-color); border-radius:var(--radius-lg); padding:48px 24px; text-align:center; box-shadow:var(--card-shadow);">
                <div style="font-size:3rem; margin-bottom:12px; filter:drop-shadow(0 4px 10px rgba(124,58,237,0.25));">🏫</div>
                <h3 style="font-size:1.25rem; font-weight:800; margin:0 0 8px 0; color:var(--text-primary);">Aún no tienes aulas privadas activas</h3>
                <p style="color:var(--text-secondary); font-size:0.95rem; max-width:540px; margin:0 auto 20px auto; line-height:1.5;">
                    Crea tu salón virtual como docente para asignar exámenes y coordinar a tus alumnos, o ingresa el código único proporcionado por tu profesor para unirte.
                </p>
                <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
                    <button class="pill-btn primary" onclick="openCreateAulaModal()"><i class="fas fa-plus"></i> Crear Mi Aula</button>
                    <button class="pill-btn secondary" onclick="openJoinAulaModal()"><i class="fas fa-key"></i> Unirme con Código</button>
                </div>
            </div>
        `;
        return;
    }

    privateAulas.forEach(a => {
        const card = document.createElement('div');
        card.className = 'aula-card-modern';
        card.innerHTML = `
            <div class="aula-card-banner" style="background:${a.bannerBg || 'var(--primary)'};">
                <div>
                    <span style="font-size:0.75rem; font-weight:700; opacity:0.9;">${a.subject}</span>
                    <h3 style="font-size:1.15rem; font-weight:800; margin:2px 0 0 0; color:white;">${a.name}</h3>
                </div>
                <span class="aula-card-code-pill" title="Código de acceso"><i class="fas fa-key"></i> ${a.code}</span>
            </div>
            <div class="aula-card-body">
                <div class="aula-card-teacher">
                    <span>${a.teacherAvatar || '👨‍🏫'}</span>
                    <span>Profesor/a: <strong>${a.teacherName}</strong></span>
                    ${a.verified ? '<i class="fas fa-check-circle" style="color:#0ea5e9; font-size:0.8rem;" title="Docente Verificado"></i>' : ''}
                </div>
                <div style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:14px;">
                    <i class="fas fa-users" style="color:var(--primary);"></i> ${a.students.length} Alumnos inscritos &nbsp;·&nbsp;
                    <i class="fas fa-file-signature" style="color:var(--accent-amber);"></i> ${a.assignedExams.length} Evaluaciones
                </div>
                <div style="margin-top:auto; display:flex; gap:8px;">
                    <button class="back-btn" style="flex:1; justify-content:center; background:var(--primary); color:white; border:none;" onclick="openAulaDetail('${a.id}')">
                        <i class="fas fa-door-open"></i> Entrar al Aula
                    </button>
                    <button class="back-btn" onclick="copyAulaCode('${a.code}', event)" title="Copiar código para invitar alumnos">
                        <i class="fas fa-copy"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Actualizar badge en el sidebar
    const badge = document.getElementById('sidebarAulasCount');
    if (badge) badge.textContent = privateAulas.length;
}

function openAulaDetail(aulaId) {
    activeAula = privateAulas.find(a => a.id === aulaId);
    if (!activeAula) return;
    playSound('click');

    document.getElementById('aulaHeroTitle').textContent = activeAula.name;
    document.getElementById('aulaHeroTeacher').innerHTML = `${activeAula.teacherAvatar} Profesor/a: <strong>${activeAula.teacherName}</strong>`;
    document.getElementById('aulaHeroCode').textContent = activeAula.code;

    // Ajustar visibilidad de botones según rol
    const isTeacher = userProfile.role === 'Profesor' || userProfile.nickname === activeAula.teacherNick;
    const btnAsignar = document.getElementById('btnAulaAsignarExamen');
    if (btnAsignar) {
        btnAsignar.style.display = isTeacher ? 'inline-flex' : 'none';
    }

    renderAulaAssignments();
    renderAulaStudents();
    renderAulaAnnouncements();

    showScreen('aula-detail');
}

function copyAulaCode(code, e) {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(code).then(() => {
        showNotif(`Código de aula "${code}" copiado al portapapeles`);
    }).catch(() => {
        prompt('Código del aula (cópialo manualmente):', code);
    });
}

function switchAulaTab(tabName, btn) {
    playSound('click');
    document.querySelectorAll('.aula-tab-item').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    ['assignments', 'students', 'stream'].forEach(t => {
        const el = document.getElementById(`aulaTabContent_${t}`);
        if (el) el.style.display = 'none';
    });

    const activeEl = document.getElementById(`aulaTabContent_${tabName}`);
    if (activeEl) activeEl.style.display = 'block';
}

function renderAulaAssignments() {
    const list = document.getElementById('aulaAssignmentsList');
    if (!list || !activeAula) return;
    list.innerHTML = '';

    if (activeAula.assignedExams.length === 0) {
        list.innerHTML = '<div style="text-align:center; padding:30px; color:var(--text-muted);">Aún no hay actividades ni exámenes asignados en este aula.</div>';
        return;
    }

    const myNick = userProfile.nickname || 'invitado';

    activeAula.assignedExams.forEach(ax => {
        const sub = ax.submissions ? ax.submissions[myNick] : null;
        const card = document.createElement('div');
        card.className = 'req-item';
        card.style.marginBottom = '12px';
        card.style.display = 'flex';
        card.style.justifyContent = 'space-between';
        card.style.alignItems = 'center';
        card.style.flexWrap = 'wrap';
        card.style.gap = '10px';

        card.innerHTML = `
            <div>
                <span style="font-size:0.75rem; background:rgba(99,102,241,0.15); color:var(--primary); padding:2px 8px; border-radius:4px; font-weight:700;">EXAMEN ASIGNADO</span>
                <h4 style="font-size:1.05rem; margin:4px 0 2px 0;">${ax.title}</h4>
                <p style="font-size:0.8rem; color:var(--text-muted);">Fecha límite de entrega: <strong>${ax.dueDate}</strong></p>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                ${sub ? `
                    <span style="color:var(--accent-emerald); font-weight:800; font-size:0.9rem;">
                        <i class="fas fa-check-circle"></i> Entregado (${sub.grade}/100)
                    </span>
                ` : `
                    <button class="back-btn" style="background:var(--primary); color:white; border:none;" onclick="startExamFromAula('${ax.examId}', '${activeAula.id}')">
                        <i class="fas fa-pen-alt"></i> Rendir Examen
                    </button>
                `}
            </div>
        `;
        list.appendChild(card);
    });
}

function renderAulaStudents() {
    const tbody = document.getElementById('aulaStudentsTableBody');
    if (!tbody || !activeAula) return;
    tbody.innerHTML = '';

    activeAula.students.forEach((s, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="display:flex; align-items:center; gap:8px;">
                    <span style="font-size:1.2rem;">${s.avatar || '🎓'}</span>
                    <strong>@${s.nick}</strong>
                </div>
            </td>
            <td><span class="sidebar-user-role-badge">${s.role}</span></td>
            <td>${s.date}</td>
            <td>
                <span style="font-weight:800; color:${s.avgGrade >= 80 ? 'var(--accent-emerald)' : 'var(--accent-amber)'};">
                    ${s.avgGrade ? s.avgGrade + '/100' : 'Pendiente'}
                </span>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderAulaAnnouncements() {
    const feed = document.getElementById('aulaAnnouncementsFeed');
    if (!feed || !activeAula) return;
    feed.innerHTML = '';

    if (activeAula.announcements.length === 0) {
        feed.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-muted);">No hay comunicados publicados aún.</div>';
        return;
    }

    activeAula.announcements.forEach(a => {
        const item = document.createElement('div');
        item.className = 'req-item';
        item.style.marginBottom = '12px';
        item.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <strong><i class="fas fa-user-circle"></i> ${a.author}</strong>
                <span style="font-size:0.75rem; color:var(--text-muted);">${a.date}</span>
            </div>
            <p style="font-size:0.88rem; line-height:1.5; margin:0;">${a.text}</p>
        `;
        feed.appendChild(item);
    });
}

// Crear nueva Aula Privada
function openCreateAulaModal() {
    const modal = document.getElementById('modalCreateAula');
    if (modal) modal.style.display = 'flex';
}

function closeCreateAulaModal() {
    const modal = document.getElementById('modalCreateAula');
    if (modal) modal.style.display = 'none';
}

function handleCreateAulaSubmit(e) {
    if (e) e.preventDefault();
    const name = document.getElementById('inputAulaName').value.trim();
    const subject = document.getElementById('inputAulaSubject').value;
    const grade = document.getElementById('inputAulaGrade').value;
    if (!name) return;

    // Generar código único aleatorio tipo MAT-789
    const subjCode = (subject.substring(0, 3)).toUpperCase();
    const randNum = Math.floor(100 + Math.random() * 900);
    const code = `${subjCode}-${randNum}`;

    const newAula = {
        id: 'aula-' + Date.now(),
        code: code,
        name: name,
        subject: subject,
        grade: grade,
        teacherName: userProfile.name || 'Profesor',
        teacherNick: userProfile.nickname || 'docente',
        teacherAvatar: userProfile.avatar || '👨‍🏫',
        verified: !!userProfile.verified,
        bannerBg: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
        students: [],
        announcements: [
            { id: 'an_' + Date.now(), author: userProfile.name || 'Profesor', date: 'Hoy', text: `¡Bienvenidos a ${name}! Código de invitación: ${code}` }
        ],
        assignedExams: []
    };

    privateAulas.unshift(newAula);
    saveAulasState();
    closeCreateAulaModal();
    renderAulasView();
    showNotif(`Aula privada "${name}" creada con código: ${code}`);
}

// Unirse a Aula con Código
function openJoinAulaModal() {
    const code = prompt('Ingresa el Código de Aula privada (ej: MAT-402):');
    if (!code || !code.trim()) return;
    const cleanCode = code.trim().toUpperCase();
    const found = privateAulas.find(a => a.code === cleanCode);

    if (!found) {
        alert('No se encontró ningún aula con el código ' + cleanCode + '. Verifica con tu profesor.');
        return;
    }

    const myNick = userProfile.nickname || 'invitado';
    const isEnrolled = found.students.some(s => s.nick === myNick);
    if (isEnrolled) {
        alert('Ya estás inscrito en esta aula privada.');
        openAulaDetail(found.id);
        return;
    }

    found.students.push({
        nick: myNick,
        avatar: userProfile.avatar || '🎓',
        role: userProfile.role || 'Estudiante',
        date: 'Hoy',
        avgGrade: null
    });

    saveAulasState();
    renderAulasView();
    showNotif(`¡Te has unido exitosamente al aula "${found.name}"!`);
    openAulaDetail(found.id);
}

// Publicar comunicado en el aula
function postAulaAnnouncement() {
    if (!activeAula) return;
    const text = prompt('Escribe el comunicado para los alumnos del aula:');
    if (!text || !text.trim()) return;

    activeAula.announcements.unshift({
        id: 'an_' + Date.now(),
        author: userProfile.name || activeAula.teacherName,
        date: 'Hoy',
        text: text.trim()
    });

    saveAulasState();
    renderAulaAnnouncements();
    showNotif('Comunicado publicado en el tablón.');
}

// --- BANCO DE EXÁMENES LOGIC ---
let activeBancoFilterSubject = 'Todas';
let activeBancoFilterType = 'todos';

function renderBancoExamenesView() {
    const grid = document.getElementById('bancoExamenesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = BANCO_EXAMENES.filter(ex => {
        const matchSubj = activeBancoFilterSubject === 'Todas' || ex.subject === activeBancoFilterSubject;
        const matchType = activeBancoFilterType === 'todos' || ex.type === activeBancoFilterType;
        return matchSubj && matchType;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:var(--text-muted);">No hay evaluaciones en esta categoría.</div>';
        return;
    }

    filtered.forEach(ex => {
        const card = document.createElement('div');
        card.className = 'exam-card-item';
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
                <span class="exam-type-badge ${ex.type}">
                    <i class="${ex.type === 'oficial' ? 'fas fa-shield-alt' : 'fas fa-users'}"></i>
                    ${ex.type === 'oficial' ? 'Examen Oficial Certificado' : 'Aporte de la Comunidad'}
                </span>
                <span style="font-size:0.75rem; color:var(--text-muted); font-weight:700;">${ex.grade}</span>
            </div>
            <h3 style="font-size:1.15rem; font-weight:800; margin-bottom:8px; line-height:1.3;">${ex.title}</h3>
            <p style="font-size:0.84rem; color:var(--text-muted); line-height:1.5; margin-bottom:14px;">${ex.desc}</p>
            <div class="exam-meta-pills">
                <span><i class="fas fa-clock"></i> ${ex.durationMin} min</span>
                <span><i class="fas fa-question-circle"></i> ${ex.questions.length} preguntas</span>
                <span><i class="fas fa-award"></i> 100 pts</span>
            </div>
            <div class="exam-actions-row">
                <button class="back-btn" style="flex:1; justify-content:center; background:var(--primary); color:white; border:none;" onclick="startExamRunner('${ex.id}')">
                    <i class="fas fa-play"></i> Rendir Evaluación
                </button>
                <button class="back-btn" onclick="openModalAsignarExamen('${ex.id}')" title="Asignar este examen a una de tus aulas privadas">
                    <i class="fas fa-share-square"></i> Asignar
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterBancoSubject(subject, btn) {
    playSound('click');
    activeBancoFilterSubject = subject;
    document.querySelectorAll('.banco-subj-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderBancoExamenesView();
}

function filterBancoType(type, btn) {
    playSound('click');
    activeBancoFilterType = type;
    document.querySelectorAll('.banco-type-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderBancoExamenesView();
}

// Asignar Examen a Aula Privada
let examToAssignId = null;

function openModalAsignarExamen(examId) {
    examToAssignId = examId;
    const select = document.getElementById('selectAulaParaAsignar');
    const modal = document.getElementById('modalAsignarExamen');
    if (!select || !modal) return;

    select.innerHTML = '';
    if (privateAulas.length === 0) {
        alert('Debes crear primero un Aula Privada para poder asignarle evaluaciones.');
        showScreen('aulas');
        return;
    }

    privateAulas.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a.id;
        opt.textContent = `${a.name} (Código: ${a.code})`;
        select.appendChild(opt);
    });

    modal.style.display = 'flex';
}

function closeModalAsignarExamen() {
    const modal = document.getElementById('modalAsignarExamen');
    if (modal) modal.style.display = 'none';
}

function confirmAsignarExamenSubmit() {
    const select = document.getElementById('selectAulaParaAsignar');
    const dueDateInput = document.getElementById('inputFechaEntrega');
    if (!select || !examToAssignId) return;

    const aula = privateAulas.find(a => a.id === select.value);
    const exam = BANCO_EXAMENES.find(e => e.id === examToAssignId);
    if (!aula || !exam) return;

    const dueDate = dueDateInput.value || 'En 7 días';

    // Verificar si ya estaba asignado
    const already = aula.assignedExams.some(x => x.examId === exam.id);
    if (already) {
        alert('Este examen ya está asignado en este aula.');
        closeModalAsignarExamen();
        return;
    }

    aula.assignedExams.unshift({
        examId: exam.id,
        title: exam.title,
        dueDate: dueDate,
        assignedDate: 'Hoy',
        submissions: {}
    });

    saveAulasState();
    closeModalAsignarExamen();
    showNotif(`✓ "${exam.title}" asignado a ${aula.name}`);
    openAulaDetail(aula.id);
}

// --- MOTOR DE EJECUCIÓN DE EXAMEN INTERACTIVO ---
let examTimerInterval = null;

function startExamFromAula(examId, aulaId) {
    startExamRunner(examId, aulaId);
}

function startExamRunner(examId, fromAulaId = null) {
    const exam = BANCO_EXAMENES.find(e => e.id === examId);
    if (!exam) return;
    playSound('click');

    currentExamSession = {
        exam: exam,
        fromAulaId: fromAulaId,
        currentIndex: 0,
        userAnswers: {},
        timeLeftSec: exam.durationMin * 60
    };

    document.getElementById('examRunnerTitle').textContent = exam.title;
    document.getElementById('examRunnerSubject').textContent = exam.subject + ' · ' + exam.grade;
    document.getElementById('examResultsPanel').style.display = 'none';
    document.getElementById('examQuestionsPanel').style.display = 'block';

    renderCurrentExamQuestion();
    startExamTimer();
    showScreen('rendir-examen');
}

function startExamTimer() {
    if (examTimerInterval) clearInterval(examTimerInterval);
    const timerDisplay = document.getElementById('examRunnerTimer');

    examTimerInterval = setInterval(() => {
        if (!currentExamSession) {
            clearInterval(examTimerInterval);
            return;
        }
        currentExamSession.timeLeftSec--;
        const m = Math.floor(currentExamSession.timeLeftSec / 60);
        const s = currentExamSession.timeLeftSec % 60;
        if (timerDisplay) {
            timerDisplay.innerHTML = `<i class="fas fa-hourglass-half"></i> ${m}:${s < 10 ? '0' : ''}${s}`;
        }

        if (currentExamSession.timeLeftSec <= 0) {
            clearInterval(examTimerInterval);
            alert('¡Tiempo agotado! El examen se enviará automáticamente.');
            finishExamSubmission();
        }
    }, 1000);
}

function renderCurrentExamQuestion() {
    if (!currentExamSession) return;
    const { exam, currentIndex, userAnswers } = currentExamSession;
    const q = exam.questions[currentIndex];

    document.getElementById('examQuestionCounter').textContent = `Pregunta ${currentIndex + 1} de ${exam.questions.length}`;
    document.getElementById('examQuestionText').textContent = q.q;

    // Renderizar paginador de preguntas
    const nav = document.getElementById('examQuestionsNavigator');
    if (nav) {
        nav.innerHTML = '';
        exam.questions.forEach((_, i) => {
            const btn = document.createElement('button');
            const isAnswered = userAnswers[i] !== undefined;
            const isCurr = i === currentIndex;
            btn.className = `view-tab-btn ${isCurr ? 'active' : ''}`;
            btn.style.padding = '4px 10px';
            btn.style.borderColor = isAnswered ? 'var(--accent-emerald)' : 'var(--border-color)';
            btn.textContent = i + 1;
            btn.onclick = () => {
                currentExamSession.currentIndex = i;
                renderCurrentExamQuestion();
            };
            nav.appendChild(btn);
        });
    }

    // Opciones
    const optionsContainer = document.getElementById('examQuestionOptions');
    optionsContainer.innerHTML = '';
    const selectedAns = userAnswers[currentIndex];

    q.options.forEach((optText, optIdx) => {
        const optDiv = document.createElement('div');
        optDiv.className = `exam-option-choice ${selectedAns === optIdx ? 'selected' : ''}`;
        optDiv.innerHTML = `
            <span style="width:26px; height:26px; border-radius:50%; border:2px solid ${selectedAns === optIdx ? 'var(--primary)' : 'var(--border-color)'}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.8rem;">
                ${String.fromCharCode(65 + optIdx)}
            </span>
            <span style="flex:1;">${optText}</span>
        `;
        optDiv.onclick = () => {
            playSound('click');
            currentExamSession.userAnswers[currentIndex] = optIdx;
            renderCurrentExamQuestion();
        };
        optionsContainer.appendChild(optDiv);
    });

    // Botones Anterior / Siguiente
    const btnPrev = document.getElementById('btnExamPrev');
    const btnNext = document.getElementById('btnExamNext');
    if (btnPrev) btnPrev.style.display = currentIndex > 0 ? 'inline-flex' : 'none';
    if (btnNext) {
        btnNext.textContent = currentIndex === exam.questions.length - 1 ? 'Revisar y Entregar' : 'Siguiente';
    }
}

function examNextQuestion() {
    if (!currentExamSession) return;
    if (currentExamSession.currentIndex < currentExamSession.exam.questions.length - 1) {
        currentExamSession.currentIndex++;
        renderCurrentExamQuestion();
    } else {
        finishExamSubmission();
    }
}

function examPrevQuestion() {
    if (!currentExamSession) return;
    if (currentExamSession.currentIndex > 0) {
        currentExamSession.currentIndex--;
        renderCurrentExamQuestion();
    }
}

function finishExamSubmission() {
    if (!currentExamSession) return;
    if (examTimerInterval) clearInterval(examTimerInterval);
    playSound('correct');

    const { exam, userAnswers, fromAulaId } = currentExamSession;
    let correctCount = 0;

    const reviewItems = exam.questions.map((q, i) => {
        const userAns = userAnswers[i];
        const isOk = userAns === q.correct;
        if (isOk) correctCount++;
        return {
            q: q.q,
            options: q.options,
            userAns: userAns,
            correctAns: q.correct,
            isOk: isOk,
            explanation: q.explanation
        };
    });

    const score = Math.round((correctCount / exam.questions.length) * 100);
    const xpEarned = Math.round(score * 0.8);
    addCodeXP(xpEarned);

    // Si viene de un Aula, guardar nota en la entrega del aula
    if (fromAulaId) {
        const aula = privateAulas.find(a => a.id === fromAulaId);
        if (aula) {
            const ax = aula.assignedExams.find(x => x.examId === exam.id);
            if (ax) {
                if (!ax.submissions) ax.submissions = {};
                ax.submissions[userProfile.nickname || 'invitado'] = {
                    grade: score,
                    date: 'Hoy'
                };
                saveAulasState();
            }
        }
    }

    // Mostrar panel de resultados
    document.getElementById('examQuestionsPanel').style.display = 'none';
    const resultsPanel = document.getElementById('examResultsPanel');
    resultsPanel.style.display = 'block';

    document.getElementById('examFinalScore').textContent = `${score} / 100`;
    document.getElementById('examFinalXp').textContent = `+${xpEarned} XP`;
    document.getElementById('examScoreFeedback').textContent = score >= 70 ? '¡Felicitaciones! Has aprobado satisfactoriamente esta evaluación.' : 'Evaluación no aprobada. Revisa los puntos de mejora y vuelve a intentarlo.';

    // Desglose de corrección
    const reviewContainer = document.getElementById('examDetailedReview');
    reviewContainer.innerHTML = '';

    reviewItems.forEach((rev, idx) => {
        const item = document.createElement('div');
        item.className = 'req-item';
        item.style.marginBottom = '14px';
        item.style.borderColor = rev.isOk ? 'var(--accent-emerald)' : 'var(--accent-rose)';
        item.style.background = rev.isOk ? 'rgba(16,185,129,0.06)' : 'rgba(244,63,94,0.06)';
        item.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
                <i class="${rev.isOk ? 'fas fa-check-circle' : 'fas fa-times-circle'}" style="color:${rev.isOk ? 'var(--accent-emerald)' : 'var(--accent-rose)'};"></i>
                <strong>Pregunta ${idx + 1}: ${rev.q}</strong>
            </div>
            <div style="font-size:0.86rem; color:var(--text-secondary); margin-bottom:6px;">
                Tu respuesta: <strong>${rev.userAns !== undefined ? rev.options[rev.userAns] : 'Sin responder'}</strong>
            </div>
            ${!rev.isOk ? `<div style="font-size:0.86rem; color:var(--accent-emerald); margin-bottom:6px;">Respuesta correcta: <strong>${rev.options[rev.correctAns]}</strong></div>` : ''}
            <div style="font-size:0.82rem; color:var(--text-muted); background:var(--bg-card); padding:8px 12px; border-radius:6px; border:1px solid var(--border-color);">
                💡 <em>${rev.explanation}</em>
            </div>
        `;
        reviewContainer.appendChild(item);
    });
}


// ========== RENDERIZADO DEL DASHBOARD PRINCIPAL ==========
function renderDashboardData() {
    loadSavedAulas();
    const container = document.getElementById('dashboardAulasContainer');
    if (!container) return;

    if (!privateAulas || privateAulas.length === 0) {
        container.innerHTML = `
            <div style="grid-column:1/-1; background:var(--bg-card); border:1px dashed var(--border-color); border-radius:var(--radius-lg); padding:28px 24px; text-align:center;">
                <div style="font-size:2.2rem; margin-bottom:8px;">🏫</div>
                <h4 style="font-size:1.1rem; font-weight:800; margin:0 0 6px 0;">Aún no estás matriculado en ninguna aula</h4>
                <p style="color:var(--text-secondary); font-size:0.9rem; max-width:480px; margin:0 auto 16px auto;">
                    Si eres docente, crea tu propio salón y comparte el código con tus alumnos. Si eres estudiante, pide el código a tu profesor.
                </p>
                <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                    <button class="back-btn" style="background:var(--primary); color:white; border:none; font-weight:700;" onclick="openCreateAulaModal()"><i class="fas fa-plus"></i> Crear Mi Aula</button>
                    <button class="back-btn" onclick="openJoinAulaModal()" style="font-weight:700;"><i class="fas fa-key"></i> Ingresar Código</button>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = '';
    privateAulas.slice(0, 3).forEach(a => {
        const div = document.createElement('div');
        div.className = 'card';
        div.style.cssText = 'border-top:4px solid var(--primary); display:flex; flex-direction:column; padding:20px;';
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
                <div>
                    <span style="font-size:0.75rem; color:var(--primary); font-weight:800; text-transform:uppercase;">${a.subject || 'General'}</span>
                    <h3 style="font-size:1.15rem; font-weight:800; margin:4px 0 0 0;">${a.name}</h3>
                </div>
                <span class="aula-card-code-pill" style="font-size:0.75rem;"><i class="fas fa-key"></i> ${a.code}</span>
            </div>
            <p style="font-size:0.86rem; color:var(--text-secondary); margin:0 0 14px 0; flex:1;">
                Prof. ${a.teacherName || 'Docente'} · ${a.students ? a.students.length : 0} alumnos
            </p>
            <div style="display:flex; gap:8px;">
                <button class="back-btn" style="flex:1; justify-content:center; background:var(--primary); color:white; border:none; font-weight:700;" onclick="openAulaDetail('${a.id}')">
                    <i class="fas fa-door-open"></i> Entrar
                </button>
                <button class="back-btn" onclick="copyAulaCode('${a.code}', event)" title="Copiar código">
                    <i class="fas fa-copy"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}


// ========== NAVEGACIÓN Y PORTAL DE BIENVENIDA (ESTILO PLUX LENTO & ABRAZADOR) ==========
function entrarPlataforma(screenId = 'main') {
    playSound('click');
    const app = document.getElementById('app');
    if (app) app.style.display = 'flex';
    showScreen(screenId);
}

function volverAWelcome() {
    playSound('click');
    showScreen('main');
}

function abrirJoinModalDesdeWelcome() {
    entrarPlataforma('aulas');
    setTimeout(() => {
        openJoinAulaModal();
    }, 450);
}

// Inicialización de la pantalla de bienvenida o hash directo
window.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash.replace('#', '').trim();
    const app = document.getElementById('app');
    if (app) app.style.display = 'flex';
    if (hash && hash !== 'welcome') {
        showScreen(hash);
    } else {
        showScreen('main');
    }
});
