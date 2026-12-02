/* ==========================================
   CALENDARIO DE ADVIENTO PARA RUBI
   SUPABASE + DICIEMBRE 2026
========================================== */


/* ==========================================
   1. CONEXIÓN CON SUPABASE
========================================== */

const SUPABASE_URL = "https://wmtsltoqhziivsfjquos.supabase.co";

const SUPABASE_KEY = "sb_publishable_G-3utj3VB8S0Y0xWyma8Mw_tJHbsZcs";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


/* ==========================================
   2. CONFIGURACIÓN
========================================== */

const YEAR = 2026;
const TOTAL_DAYS = 24;
const TIME_ZONE = "Europe/Berlin";


/* ==========================================
   3. ELEMENTOS HTML
========================================== */

const calendarGrid = document.getElementById("calendar-grid");

const modal = document.getElementById("gift-modal");
const closeModalButton = document.getElementById("close-modal");

const modalDay = document.getElementById("modal-day");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");
const modalImages = document.getElementById("modal-images");

const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");

const statusText = document.getElementById("status");


/* ==========================================
   4. FECHA ACTUAL DE ALEMANIA
========================================== */

function getBerlinDate() {

    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const year = Number(
        parts.find(part => part.type === "year").value
    );

    const month = Number(
        parts.find(part => part.type === "month").value
    );

    const day = Number(
        parts.find(part => part.type === "day").value
    );

    return { year, month, day };
}


function getUnlockedDay() {

    const today = getBerlinDate();

    if (today.year < YEAR || today.month < 12) {
        return 0;
    }

    if (today.year > YEAR || today.month > 12) {
        return TOTAL_DAYS;
    }

    return Math.min(today.day, TOTAL_DAYS);
}


/* ==========================================
   5. CARGAR REGALOS DESDE SUPABASE
========================================== */

let gifts = [];

async function loadGifts() {

    calendarGrid.innerHTML = `
        <p class="loading">
            Preparando tus regalitos... ♡
        </p>
    `;

    const { data, error } = await supabaseClient
        .from("gifts")
        .select("*")
        .order("day", { ascending: true });

    if (error) {

        console.error("Error de Supabase:", error);

        calendarGrid.innerHTML = `
            <p class="loading">
                No hemos podido preparar tus regalitos.<br>
                Inténtalo de nuevo más tarde. ♡
            </p>
        `;

        statusText.textContent =
            "Ha ocurrido un problema al conectar con el calendario.";

        return;
    }

    gifts = data || [];

    createCalendar();
}


/* ==========================================
   6. CREAR LAS 24 CAJITAS
========================================== */

function createCalendar() {

    calendarGrid.innerHTML = "";

    const unlockedDay = getUnlockedDay();

    let openedCount = 0;

    for (let day = 1; day <= TOTAL_DAYS; day++) {

        const isUnlocked = day <= unlockedDay;
        const isSpecial = day === 24;

        const button = document.createElement("button");

        button.className = "gift-box";

        if (!isUnlocked) {
            button.classList.add("locked");
        }

        if (isSpecial) {
            button.classList.add("special");
        }

        button.disabled = !isUnlocked;

        // Número del regalo

        const number = document.createElement("span");

        number.className = "gift-number";

        number.textContent = String(day).padStart(2, "0");


        // Icono del regalo

        const icon = document.createElement("span");

        icon.className = "gift-icon";

        icon.textContent = isUnlocked ? "🎁" : "🔒";


        // Estado del regalo

        const status = document.createElement("span");

        status.className = "gift-status";

        status.textContent = isUnlocked ? "ABRIR" : "BLOQUEADO";


        button.appendChild(number);
        button.appendChild(icon);
        button.appendChild(status);


        // Si está desbloqueado, permitir abrirlo.

        if (isUnlocked) {

            openedCount++;

            button.addEventListener("click", () => {
                openGift(day);
            });

        }

        calendarGrid.appendChild(button);

    }

    updateProgress(openedCount);

    updateStatus(unlockedDay);
}


/* ==========================================
   7. ACTUALIZAR EL PROGRESO
========================================== */

function updateProgress(openedCount) {

    progressLabel.textContent =
        `${openedCount} / ${TOTAL_DAYS}`;

    const percentage =
        (openedCount / TOTAL_DAYS) * 100;

    progressFill.style.width = `${percentage}%`;
}


/* ==========================================
   8. MENSAJE DE ESTADO
========================================== */

function updateStatus(unlockedDay) {

    if (unlockedDay === 0) {

        statusText.textContent =
            "¡Tus regalitos comenzarán el 1 de diciembre! ♡";

    } else if (unlockedDay < 24) {

        statusText.textContent =
            `¡Ya puedes descubrir ${unlockedDay} regalitos! ♡`;

    } else {

        statusText.textContent =
            "¡Todos tus regalitos están disponibles! Feliz Navidad ♡";

    }

}


/* ==========================================
   9. ABRIR UN REGALO
========================================== */

async function openGift(day) {

    // Comprobar la fecha antes de abrir.

    if (day > getUnlockedDay()) {
        return;
    }

    const gift = gifts.find(item => item.day === day);

    if (!gift) {

        statusText.textContent =
            "Este regalito todavía no está preparado. ♡";

        return;
    }

    // Mostrar el contenido.

    modalDay.textContent =
        `DÍA ${String(day).padStart(2, "0")}`;

    modalTitle.textContent =
        gift.title || "Un regalo para ti ♡";

    modalContent.textContent =
        gift.content || "";

    modalImages.innerHTML = "";

    // Abrir la ventana.

    modal.classList.add("visible");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";


    // Cargar las fotografías.

    const images = Array.isArray(gift.images)
        ? gift.images
        : [];

    for (const imagePath of images) {

        if (typeof imagePath !== "string" || !imagePath.trim()) {
            continue;
        }

        const { data, error } = await supabaseClient
            .storage
            .from("regalos")
            .createSignedUrl(imagePath, 3600);

        if (error) {

            console.error(
                "No se pudo cargar la fotografía:",
                error
            );

            continue;
        }

        const figure = document.createElement("figure");

        figure.className = "gift-image-item";

        const image = document.createElement("img");

        image.src = data.signedUrl;

        image.alt = "Un recuerdo especial";

        image.loading = "lazy";

        figure.appendChild(image);

        modalImages.appendChild(figure);

    }

}


/* ==========================================
   10. CERRAR LA VENTANA
========================================== */

function closeGift() {

    modal.classList.remove("visible");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


closeModalButton.addEventListener("click", closeGift);


// Cerrar al pulsar fuera de la ventana.

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeGift();
    }

});


// Cerrar con Escape.

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("visible")
    ) {
        closeGift();
    }

});


/* ==========================================
   11. INICIAR CALENDARIO
========================================== */

loadGifts();
