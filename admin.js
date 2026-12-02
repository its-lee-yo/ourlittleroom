/* ==========================================
   PANEL DE ADMINISTRACIÓN
   CALENDARIO DE RUBI
========================================== */


/* ==========================================
   1. SUPABASE
========================================== */

const SUPABASE_URL = "https://wmtsltoqhziivsfjquos.supabase.co";

const SUPABASE_KEY = "sb_publishable_G-3utj3VB8S0Y0xWyma8Mw_tJHbsZcs";

const ADMIN_UID = "f1cfbed3-451d-46c2-906e-e932a3c1b31a";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


/* ==========================================
   2. ELEMENTOS
========================================== */

const loginScreen = document.getElementById("login-screen");
const adminPanel = document.getElementById("admin-panel");

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

const logoutButton = document.getElementById("logout-button");

const dayList = document.getElementById("day-list");

const editorDay = document.getElementById("editor-day");
const editorStatus = document.getElementById("editor-status");

const giftTitle = document.getElementById("gift-title");
const giftContent = document.getElementById("gift-content");

const giftFiles = document.getElementById("gift-files");
const imageList = document.getElementById("image-list");
const imageCount = document.getElementById("image-count");

const saveDraftButton = document.getElementById("save-draft");
const publishButton = document.getElementById("publish-gift");

const saveMessage = document.getElementById("save-message");


/* ==========================================
   3. ESTADO
========================================== */

let gifts = [];
let selectedDay = null;

let currentImages = [];
let pendingFiles = [];

let saving = false;


/* ==========================================
   4. AUTENTICACIÓN
========================================== */

async function verifySession() {

    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        showLogin();
        return;
    }

    const user = data.session.user;

    if (user.id !== ADMIN_UID) {

        await supabaseClient.auth.signOut();

        showLogin();

        loginError.textContent =
            "Esta cuenta no tiene permisos de administrador.";

        return;
    }

    showAdmin();

}


function showLogin() {

    loginScreen.classList.remove("hidden");
    adminPanel.classList.add("hidden");

}


async function showAdmin() {

    loginScreen.classList.add("hidden");
    adminPanel.classList.remove("hidden");

    await loadGifts();

}


/* ==========================================
   5. INICIAR SESIÓN
========================================== */

loginForm.addEventListener("submit", async event => {

    event.preventDefault();

    loginError.textContent = "";

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const button = document.getElementById("login-button");

    button.disabled = true;
    button.textContent = "Comprobando...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    button.disabled = false;
    button.textContent = "Iniciar sesión";

    if (error) {

        loginError.textContent =
            "No se pudo iniciar sesión. Comprueba tus datos.";

        return;
    }

    if (data.user.id !== ADMIN_UID) {

        await supabaseClient.auth.signOut();

        loginError.textContent =
            "Esta cuenta no tiene permisos de administrador.";

        return;
    }

    await showAdmin();

});


/* ==========================================
   6. CERRAR SESIÓN
========================================== */

logoutButton.addEventListener("click", async () => {

    await supabaseClient.auth.signOut();

    selectedDay = null;

    showLogin();

});


/* ==========================================
   7. CARGAR REGALOS
========================================== */

async function loadGifts() {

    dayList.textContent = "Cargando...";

    const { data, error } = await supabaseClient
        .from("gifts")
        .select("*")
        .order("day", { ascending: true });

    if (error) {

        console.error(error);

        dayList.textContent =
            "No se pudieron cargar los regalos.";

        return;
    }

    gifts = data || [];

    renderDayList();

    if (selectedDay !== null) {

        selectDay(selectedDay);

    } else {

        selectDay(1);

    }

}


/* ==========================================
   8. LISTA DE DÍAS
========================================== */

function renderDayList() {

    dayList.innerHTML = "";

    for (let day = 1; day <= 24; day++) {

        const gift = gifts.find(item => item.day === day);

        const button = document.createElement("button");

        button.className = "day-button";

        if (gift?.is_published) {
            button.classList.add("published");
        }

        if (day === 24) {
            button.classList.add("special");
        }

        if (day === selectedDay) {
            button.classList.add("active");
        }

        const number = document.createElement("span");

        number.textContent = String(day).padStart(2, "0");

        const label = document.createElement("small");

        label.textContent = gift?.is_published
            ? "Publicado"
            : "Borrador";

        button.appendChild(number);
        button.appendChild(label);

        button.addEventListener("click", () => {
            selectDay(day);
        });

        dayList.appendChild(button);

    }

}


/* ==========================================
   9. SELECCIONAR UN REGALO
========================================== */

function selectDay(day) {

    selectedDay = day;

    const gift = gifts.find(item => item.day === day);

    currentImages = Array.isArray(gift?.images)
        ? [...gift.images]
        : [];

    pendingFiles = [];

    editorDay.textContent =
        day === 24
            ? "Día 24 · Sorpresa especial"
            : `Día ${String(day).padStart(2, "0")}`;

    giftTitle.value = gift?.title || "";

    giftContent.value = gift?.content || "";

    updateEditorStatus(gift?.is_published);

    saveMessage.textContent = "";

    giftFiles.value = "";

    renderImages();

    renderDayList();

}


/* ==========================================
   10. ESTADO DEL REGALO
========================================== */

function updateEditorStatus(isPublished) {

    editorStatus.className = "status-badge";

    if (isPublished) {

        editorStatus.textContent = "Publicado";

        editorStatus.classList.add("published");

    } else {

        editorStatus.textContent = "Borrador";

    }

}


/* ==========================================
   11. MOSTRAR IMÁGENES
========================================== */

async function renderImages() {

    imageList.innerHTML = "";

    imageCount.textContent =
        `${currentImages.length + pendingFiles.length} archivos`;

    for (const path of currentImages) {

        const { data, error } = await supabaseClient
            .storage
            .from("regalos")
            .createSignedUrl(path, 3600);

        if (error) {
            console.error(error);
            continue;
        }

        const item = document.createElement("div");

        item.className = "image-item";

        const img = document.createElement("img");

        img.src = data.signedUrl;

        img.alt = "Imagen del regalo";

        const remove = document.createElement("button");

        remove.textContent = "Eliminar";

        remove.addEventListener("click", () => {

            currentImages = currentImages.filter(
                image => image !== path
            );

            renderImages();

        });

        item.appendChild(img);
        item.appendChild(remove);

        imageList.appendChild(item);

    }

    for (let index = 0; index < pendingFiles.length; index++) {

        const file = pendingFiles[index];

        const item = document.createElement("div");

        item.className = "image-item";

        const img = document.createElement("img");

        img.src = URL.createObjectURL(file);

        img.alt = file.name;

        const remove = document.createElement("button");

        remove.textContent = "Quitar";

        remove.addEventListener("click", () => {

            URL.revokeObjectURL(img.src);

            pendingFiles.splice(index, 1);

            renderImages();

        });

        item.appendChild(img);
        item.appendChild(remove);

        imageList.appendChild(item);

    }

}


/* ==========================================
   12. SELECCIONAR ARCHIVOS
========================================== */

giftFiles.addEventListener("change", event => {

    const files = Array.from(event.target.files);

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif"
    ];

    for (const file of files) {

        if (!allowedTypes.includes(file.type)) {
            continue;
        }

        if (file.size > 5 * 1024 * 1024) {

            alert(
                `${file.name} supera el límite de 5 MB.`
            );

            continue;
        }

        pendingFiles.push(file);

    }

    giftFiles.value = "";

    renderImages();

});


/* ==========================================
   13. SUBIR FOTOGRAFÍAS
========================================== */

async function uploadPendingFiles() {

    const uploadedPaths = [];

    for (const file of pendingFiles) {

        const extension = file.name.split(".").pop().toLowerCase();

        const filename =
            `${crypto.randomUUID()}.${extension}`;

        const folder =
            String(selectedDay).padStart(2, "0");

        const path = `${folder}/${filename}`;

        const { error } = await supabaseClient
            .storage
            .from("regalos")
            .upload(path, file, {
                cacheControl: "3600",
                upsert: false
            });

        if (error) {

            console.error(error);

            throw new Error(
                `No se pudo subir ${file.name}: ${error.message}`
            );

        }

        uploadedPaths.push(path);

    }

    return uploadedPaths;

}


/* ==========================================
   14. GUARDAR REGALO
========================================== */

async function saveGift(publish) {

    if (selectedDay === null || saving) {
        return;
    }

    saving = true;

    saveDraftButton.disabled = true;
    publishButton.disabled = true;

    saveMessage.textContent = "Guardando...";

    try {

        // Subir las fotografías pendientes.

        const uploadedPaths = await uploadPendingFiles();

        const finalImages = [
            ...currentImages,
            ...uploadedPaths
        ];

        const giftData = {

            day: selectedDay,

            title: giftTitle.value.trim() || "Una sorpresa para ti",

            content: giftContent.value,

            images: finalImages,

            is_published: publish,

            updated_at: new Date().toISOString()

        };


        // Guardar en Supabase.

        const { error } = await supabaseClient
            .from("gifts")
            .upsert(giftData, {
                onConflict: "day"
            });

        if (error) {
            throw error;
        }


        // Actualizar los archivos locales.

        pendingFiles = [];

        currentImages = finalImages;

        gifts = gifts.filter(
            gift => gift.day !== selectedDay
        );

        gifts.push(giftData);

        gifts.sort((a, b) => a.day - b.day);


        // Mostrar resultado.

        updateEditorStatus(publish);

        renderDayList();

        await renderImages();

        saveMessage.textContent = publish
            ? "Regalo publicado correctamente."
            : "Borrador guardado correctamente.";

    } catch (error) {

        console.error(error);

        saveMessage.textContent =
            `Error: ${error.message}`;

        saveMessage.style.color = "#c03945";

    } finally {

        saving = false;

        saveDraftButton.disabled = false;
        publishButton.disabled = false;

        setTimeout(() => {
            saveMessage.style.color = "";
        }, 4000);

    }

}


/* ==========================================
   15. BOTONES DE GUARDADO
========================================== */

saveDraftButton.addEventListener("click", () => {
    saveGift(false);
});

publishButton.addEventListener("click", () => {

    const confirmed = confirm(
        "¿Quieres publicar este regalo? Rubi podrá verlo cuando llegue su día."
    );

    if (confirmed) {
        saveGift(true);
    }

});


/* ==========================================
   16. INICIAR PANEL
========================================== */

verifySession();
