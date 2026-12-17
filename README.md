# 🔮 Madame Rous · Consultorio Espiritual

Juego web interactivo tipo *escape room* místico construido con **HTML, CSS y Vanilla JavaScript** (sin frameworks ni librerías externas). Supera las pruebas del consultorio, descubre el número sagrado de los arcanos y completa el ritual sin agotar tu energía astral.

## ✨ Demo en vivo
👉 [Jugar a Madame Rous](https://jsanjosel01.github.io/ConsultorioEspiritual/)

## 🎮 ¿Cómo se juega?
1. **Registro de energía:** Introduce tu nombre y signo zodiacal (validación en tiempo real).
2. **El Altar (Drag & Drop):** Arrastra únicamente los **3 amuletos mágicos** al tapete. Cada objeto incorrecto resta 1 bola de energía astral.
3. **La Tirada del Tarot:** Haz clic en el mazo para revelar los 3 números sagrados.
4. **Ritual de las Velas:** Introduce la secuencia correcta en el teclado de velas y pulsa **Conjurar** para recibir tu lectura personalizada según tu elemento.

## 🛠️ Retos técnicos y características
* **Arquitectura SPA en Vanilla JS:** Gestión centralizada del estado (`estado`) y transiciones fluidas entre pantallas sin recargar la página.
* **Drag & Drop multiplataforma:** Implementación de la API nativa de HTML5 (`dragstart`, `dragover`, `drop`) combinada con eventos táctiles personalizados (`touchstart`, `touchmove`, `touchend`) para que funcione con fluidez tanto en escritorio como en móvil.
* **Delegación de eventos y accesibilidad:** Uso de `event.target.closest()` en el teclado de velas, mensajes con `aria-live="polite"` y soporte para `prefers-reduced-motion`.
* **Validación en tiempo real:** Expresión regular Unicode (`/^[\\p{L}\\s]{1,20}$/u`) para admitir acentos y `ñ`, con feedback visual instantáneo.
* **Diseño visual cuidado:** Interfaz responsive con estética oscura mística, efecto *glassmorphism* (`backdrop-filter`), partículas animadas en el fondo y micro-interacciones CSS (levitación y giro de cartas independientes usando `translate` y `transform`).

## 💻 Tecnologías utilizadas
* **HTML5** (semántico y accesible)
* **CSS3** (Flexbox, Grid, variables CSS, animaciones `@keyframes`, diseño *mobile-first* / responsive)
* **JavaScript ES6+** (DOM, eventos, temporizadores, gestión de estado)
* **Google Fonts** (`Cinzel` y `Lora`)

## 🚀 Cómo probarlo en local
```bash
git clone [https://github.com/jsanjosel01/ConsultorioEspiritual.git](https://github.com/jsanjosel01/ConsultorioEspiritual.git)
cd ConsultorioEspiritual
