:root {
    --wine: #780f25;
    --dark-wine: #430918;
    --red: #a82038;
    --cream: #fff4df;
    --gold: #e8bd70;
    --green: #174b37;
    --dark-green: #0c3025;
    --text: #4a1721;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    min-height: 100vh;
    color: var(--cream);
    font-family: "Nunito", sans-serif;

    background:
        radial-gradient(ellipse at top, #a42a40 0%, transparent 55%),
        linear-gradient(145deg, #260b18, #4b1023 50%, #160d1b);

    overflow-x: hidden;
}

/* BARRA SUPERIOR */

.top-bar {
    min-height: 35px;
    padding: 9px 7%;

    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;

    background: linear-gradient(#f2d89e, #c99b54 48%, #9d6d32);

    color: #481321;

    border-bottom: 2px solid #ffe6ad;

    font-family: "DM Mono", monospace;
    font-size: 10px;
    letter-spacing: 1.5px;
    font-weight: 500;
}

/* NIEVE */

.snow-layer {
    position: fixed;
    inset: 0;

    pointer-events: none;
    z-index: 10;
    opacity: 0.55;

    background-image:
        radial-gradient(2px 2px at 20px 30px, white 50%, transparent 100%),
        radial-gradient(2px 2px at 80px 120px, white 50%, transparent 100%),
        radial-gradient(3px 3px at 150px 70px, white 50%, transparent 100%),
        radial-gradient(2px 2px at 220px 180px, white 50%, transparent 100%),
        radial-gradient(2px 2px at 300px 40px, white 50%, transparent 100%);

    background-size: 350px 230px;

    animation: snowfall 12s linear infinite;
}

@keyframes snowfall {
    from {
        background-position: 0 0;
    }

    to {
        background-position: 100px 500px;
    }
}

/* CONTENEDOR */

.page-container {
    width: min(100% - 32px, 920px);
    margin: 0 auto;
}

/* INTRODUCCIÓN */

.intro {
    text-align: center;
    padding: 65px 15px 40px;
}

.small-decoration {
    color: var(--gold);
    font-size: 25px;
    letter-spacing: 12px;
    margin-bottom: 18px;
}

.eyebrow {
    color: #eacb9b;

    font-family: "DM Mono", monospace;
    text-transform: uppercase;

    font-size: 10px;
    letter-spacing: 2.5px;

    margin-bottom: 17px;
}

h1 {
    font-family: "Playfair Display", serif;

    font-size: clamp(42px, 8vw, 76px);
    line-height: 1.05;

    color: #fff1d9;

    text-shadow:
        0 4px 0 #6b1729,
        0 7px 18px #16030b;
}

h1 em {
    color: #f0c77d;
    font-weight: 600;
}

.intro-text {
    margin-top: 20px;

    color: #f2d9c7;

    line-height: 1.8;
    font-size: 15px;
}

/* PROGRESO */

.progress-box {
    width: min(100%, 340px);

    margin: 35px auto 0;
    padding: 14px 16px;

    background: linear-gradient(135deg, #68172b, #3e1020);

    border: 1px solid #d5a45d;

    box-shadow:
        inset 0 1px 0 #ffffff35,
        0 5px 15px #17040c66;
}

.progress-heading {
    display: flex;
    justify-content: space-between;
    gap: 10px;

    margin-bottom: 9px;

    color: #f4d8a8;

    font-family: "DM Mono", monospace;
    font-size: 9px;
    letter-spacing: 1px;
}

.progress-track {
    height: 9px;

    background: #260a17;
    border: 1px solid #a97843;

    padding: 1px;
}

.progress-fill {
    height: 100%;
    width: 0%;

    background: linear-gradient(90deg, #d59a49, #ffe2a1);

    transition: width 0.5s ease;
}

/* CALENDARIO */

.calendar-section {
    margin-top: 25px;
    padding: 30px 22px 35px;

    background: linear-gradient(145deg, #164532, #0d2c22);

    border: 3px solid #c69b58;
    outline: 1px solid #f4d89b;
    outline-offset: -9px;

    box-shadow: 0 12px 35px #09040c88;
}

.section-heading {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;

    color: #f1d49b;
}

.section-heading span {
    font-size: 22px;
}

.section-heading h2 {
    font-family: "Playfair Display", serif;
    font-size: clamp(23px, 5vw, 32px);
    font-weight: 600;
}

.section-description {
    text-align: center;

    margin: 10px 0 30px;

    color: #c9ddc9;
    font-size: 13px;
}

/* CUADRÍCULA */

.calendar-grid {
    display: grid;

    grid-template-columns: repeat(4, minmax(0, 1fr));

    gap: 17px;

    max-width: 700px;
    margin: 0 auto;
}

/* CAJITAS */

.gift-box {
    position: relative;

    min-height: 112px;

    border: 2px solid #f0cc86;
    border-radius: 5px;

    cursor: pointer;
    overflow: hidden;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    color: #fff2d6;

    background:
        linear-gradient(90deg, transparent 43%, #f0cc8644 43%, #f0cc8644 57%, transparent 57%),
        linear-gradient(0deg, transparent 43%, #f0cc8644 43%, #f0cc8644 57%, transparent 57%),
        linear-gradient(145deg, #c43d4d, #84162d);

    box-shadow:
        inset 0 2px 5px #ffffff55,
        inset 0 -5px 8px #3a071b66,
        0 5px 0 #6e1429,
        0 8px 12px #00000055;

    transition: transform 0.2s ease, filter 0.2s ease;
}

.gift-box::before {
    content: "";

    position: absolute;
    top: 0;
    left: 50%;

    transform: translateX(-50%);

    width: 13px;
    height: 100%;

    background: linear-gradient(90deg, #e8b866, #fff0b8, #c58a40);

    opacity: 0.95;
}

.gift-box::after {
    content: "✧";

    position: absolute;
    top: 6px;
    right: 9px;

    font-size: 13px;
    color: #ffe4a6;
}

.gift-box:hover:not(:disabled) {
    transform: translateY(-5px) scale(1.035);
    filter: brightness(1.13);
}

.gift-box:active:not(:disabled) {
    transform: translateY(2px);
}

.gift-number {
    position: relative;
    z-index: 1;

    font-family: "Playfair Display", serif;
    font-size: 32px;
    font-weight: 700;

    text-shadow: 0 2px 3px #4c0a1a;
}

.gift-icon {
    position: relative;
    z-index: 1;

    font-size: 18px;
}

.gift-status {
    position: relative;
    z-index: 1;

    font-family: "DM Mono", monospace;
    font-size: 8px;
    letter-spacing: 1px;
    text-transform: uppercase;
}

/* CAJITAS BLOQUEADAS */

.gift-box.locked {
    cursor: not-allowed;

    filter: grayscale(0.55) brightness(0.65);

    background:
        linear-gradient(90deg, transparent 43%, #d2bd8b55 43%, #d2bd8b55 57%, transparent 57%),
        linear-gradient(0deg, transparent 43%, #d2bd8b55 43%, #d2bd8b55 57%, transparent 57%),
        linear-gradient(145deg, #63736b, #34473d);

    border-color: #9caa91;

    box-shadow:
        inset 0 2px 5px #ffffff33,
        0 5px 0 #26382e;
}

/* DÍA 24 */

.gift-box.special {
    background:
        linear-gradient(90deg, transparent 43%, #fff0b8 43%, #fff0b8 57%, transparent 57%),
        linear-gradient(0deg, transparent 43%, #fff0b8 43%, #fff0b8 57%, transparent 57%),
        linear-gradient(145deg, #e6b65c, #a86a25);

    border-color: #fff0b8;
    color: #fff9e8;
}

.gift-box.special.locked {
    filter: grayscale(0.6) brightness(0.65);
}

/* ESTADO DE CARGA */

.loading {
    grid-column: 1 / -1;

    text-align: center;
    padding: 30px;

    color: #f1d49b;
}

.calendar-status {
    min-height: 20px;

    margin-top: 20px;

    text-align: center;

    color: #f1d49b;
    font-size: 12px;
}

/* NOTA INFERIOR */

.bottom-note {
    text-align: center;
    padding: 50px 15px 35px;

    color: #f4d8b7;
}

.ornament {
    color: var(--gold);
    font-size: 35px;
    margin-bottom: 12px;
}

.bottom-note p {
    font-family: "Playfair Display", serif;
    font-style: italic;
    font-size: 18px;
    line-height: 1.7;
}

.bottom-note span {
    display: block;

    margin-top: 14px;

    color: #e9bd7a;

    font-family: "DM Mono", monospace;
    font-size: 10px;
    letter-spacing: 2px;
}

/* PIE */

footer {
    display: flex;
    justify-content: space-between;
    gap: 10px;

    padding: 18px 5px 25px;

    color: #c69d83;

    border-top: 1px solid #ffffff25;

    font-family: "DM Mono", monospace;
    font-size: 9px;
    letter-spacing: 1px;
}

/* VENTANA DEL REGALO */

.modal-overlay {
    position: fixed;
    inset: 0;

    z-index: 20;

    display: none;
    align-items: center;
    justify-content: center;

    padding: 18px;

    background: #10050dcc;
    backdrop-filter: blur(5px);
}

.modal-overlay.visible {
    display: flex;
}

.gift-window {
    width: min(100%, 550px);
    max-height: 90vh;

    overflow-y: auto;

    background: #fff3df;
    color: var(--text);

    border: 3px solid #d4a65f;

    box-shadow:
        0 0 0 3px #5e1727,
        0 15px 60px #00000099;

    animation: appear 0.25s ease-out;
}

@keyframes appear {
    from {
        opacity: 0;
        transform: scale(0.92) translateY(12px);
    }

    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}

.window-titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 12px 15px;

    color: #fff0d3;

    background: linear-gradient(#a52d43, #681329);

    border-bottom: 2px solid #e8c17e;

    font-family: "DM Mono", monospace;
    font-size: 10px;
    letter-spacing: 1.5px;
}

.close-button {
    width: 25px;
    height: 25px;

    border: 1px solid #f3d9aa;

    background: linear-gradient(#d94b57, #8b172b);

    color: white;
    font-size: 20px;
    line-height: 18px;

    cursor: pointer;
}

.close-button:hover {
    filter: brightness(1.2);
}

.window-content {
    padding: 30px 28px;
    text-align: center;
}

.modal-decoration {
    font-size: 42px;
    margin-bottom: 10px;
}

.modal-day {
    color: #a36b36;

    font-family: "DM Mono", monospace;
    font-size: 10px;
    letter-spacing: 2px;
}

.window-content h2 {
    margin-top: 9px;

    color: #751b30;

    font-family: "Playfair Display", serif;
    font-size: clamp(25px, 5vw, 34px);
}

.modal-divider {
    margin: 18px 0;

    color: #b98542;
    letter-spacing: 7px;
}

.gift-text {
    color: #56303a;

    font-size: 15px;
    line-height: 1.9;

    white-space: pre-line;
    overflow-wrap: anywhere;
}

/* IMÁGENES */

.gift-images {
    display: grid;

    grid-template-columns: repeat(2, minmax(0, 1fr));

    gap: 12px;
    margin-top: 22px;
}

.gift-images:empty {
    display: none;
}

.gift-image-item {
    margin: 0;
    min-width: 0;
}

.gift-image-item img {
    display: block;

    width: 100%;
    max-height: 300px;

    object-fit: cover;

    border: 4px solid white;
    outline: 1px solid #d6b77f;

    box-shadow: 0 3px 10px #4d1b2425;
}

.gift-image-item figcaption {
    margin-top: 7px;

    color: #865b50;

    font-size: 11px;
    font-style: italic;
}

.modal-signature {
    margin-top: 28px;

    color: #9a5d48;

    font-family: "Playfair Display", serif;
    font-style: italic;
    font-size: 16px;
}

.window-footer {
    padding: 10px;

    text-align: center;

    background: #ead6b9;

    border-top: 1px solid #d5b17c;

    color: #86552f;

    font-family: "DM Mono", monospace;
    font-size: 9px;
    letter-spacing: 2px;
}

/* MÓVILES */

@media (max-width: 600px) {

    .top-bar {
        font-size: 8px;
        padding: 9px 12px;
        letter-spacing: 0.7px;
    }

    .intro {
        padding-top: 48px;
    }

    .calendar-section {
        padding: 25px 16px 30px;
    }

    .calendar-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
    }

    .gift-box {
        min-height: 100px;
    }

    .gift-number {
        font-size: 28px;
    }

    .window-content {
        padding: 25px 18px;
    }

    .gift-images {
        grid-template-columns: 1fr;
    }

    .gift-image-item img {
        max-height: 350px;
    }
}

@media (max-width: 360px) {

    .calendar-grid {
        gap: 8px;
    }

    .gift-box {
        min-height: 88px;
    }

    .gift-number {
        font-size: 25px;
    }

    .gift-status {
        font-size: 7px;
    }
}
