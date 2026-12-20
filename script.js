
const startButton = document.getElementById("start-button");
const galleryPage = document.getElementById("gallery-page");

startButton.addEventListener("click", function () {
    document.querySelector(".main-container").style.display = "none";

    galleryPage.hidden = false;

    document.body.classList.add("gallery-mode");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


const nextButton = document.querySelector(".next-button");
const storyPage = document.getElementById("story-page");

nextButton.addEventListener("click", function () {
    document.getElementById("gallery-page").hidden = true;
    storyPage.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});



const messagesPage = document.getElementById("messages-page");

// Harmadik oldal -> negyedik oldal
const storyNextButton = document.querySelector(".story-next-button");

storyNextButton.addEventListener("click", function () {
    document.getElementById("story-page").hidden = true;
    messagesPage.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Vissza gombok
const backButtons = document.querySelectorAll(".back-button");

backButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const storyPage = document.getElementById("story-page");
        const galleryPage = document.getElementById("gallery-page");
        const mainPage = document.querySelector(".main-container");

        if (!messagesPage.hidden) {
            messagesPage.hidden = true;
            storyPage.hidden = false;
        } else if (!storyPage.hidden) {
            storyPage.hidden = true;
            galleryPage.hidden = false;
        } else if (!galleryPage.hidden) {
            galleryPage.hidden = true;
            mainPage.style.display = "flex";
            document.body.classList.remove("gallery-mode");
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});


const scratchPage = document.getElementById("scratch-page");
const scratchFinishPage = document.getElementById("scratch-finish-page");
const scratchCanvas = document.getElementById("scratch-canvas");
const scratchCtx = scratchCanvas.getContext("2d");

let isScratching = false;
let scratchFinished = false;

// Kaparós felület előkészítése
function setupScratchCard() {
    const rect = scratchCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    scratchCanvas.width = rect.width * dpr;
    scratchCanvas.height = rect.height * dpr;

    scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scratchCtx.globalCompositeOperation = "source-over";

    const gradient = scratchCtx.createLinearGradient(
        0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#e9b8c9");
    gradient.addColorStop(0.5, "#f8dce6");
    gradient.addColorStop(1, "#dca0b7");

    scratchCtx.fillStyle = gradient;
    scratchCtx.fillRect(0, 0, rect.width, rect.height);

    // Apró díszítő csillagok
    scratchCtx.fillStyle = "rgba(255,255,255,0.55)";

    for (let i = 0; i < 70; i++) {
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;

        scratchCtx.beginPath();
        scratchCtx.arc(x, y, 1.5, 0, Math.PI * 2);
        scratchCtx.fill();
    }

    // Felirat a kaparós rétegen
    scratchCtx.fillStyle = "#9f5875";
    scratchCtx.textAlign = "center";
    scratchCtx.font = "bold 17px Georgia";
    scratchCtx.fillText("♡ KAPARJ LE! ♡", rect.width / 2, rect.height / 2 - 8);

    scratchCtx.font = "13px Arial";
    scratchCtx.fillText(
        "alatta egy üzenet vár rád...",
        rect.width / 2,
        rect.height / 2 + 20
    );

    scratchCanvas.style.opacity = "1";
    scratchCanvas.style.pointerEvents = "auto";

    scratchFinished = false;
}

// Kaparás
function scratchAt(x, y) {
    if (scratchFinished) return;

    scratchCtx.globalCompositeOperation = "destination-out";
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, 23, 0, Math.PI * 2);
    scratchCtx.fill();
}

// Mennyi részt kapart már le?
function checkScratchProgress() {
    const imageData = scratchCtx.getImageData(
        0, 0, scratchCanvas.width, scratchCanvas.height
    );

    let transparentPixels = 0;
    let totalPixels = 0;

    for (let i = 3; i < imageData.data.length; i += 80) {
        totalPixels++;

        if (imageData.data[i] < 50) {
            transparentPixels++;
        }
    }

    const percentage = transparentPixels / totalPixels;

    if (percentage > 0.50) {
        scratchFinished = true;
        scratchCanvas.style.transition = "opacity 0.7s ease";
        scratchCanvas.style.opacity = "0";
        scratchCanvas.style.pointerEvents = "none";
    }
}

// Egér és telefonos érintés kezelése
scratchCanvas.addEventListener("pointerdown", function (event) {
    isScratching = true;
    scratchCanvas.setPointerCapture(event.pointerId);

    const rect = scratchCanvas.getBoundingClientRect();
    scratchAt(event.clientX - rect.left, event.clientY - rect.top);
});

scratchCanvas.addEventListener("pointermove", function (event) {
    if (!isScratching || scratchFinished) return;

    const rect = scratchCanvas.getBoundingClientRect();
    scratchAt(event.clientX - rect.left, event.clientY - rect.top);

    checkScratchProgress();
});

scratchCanvas.addEventListener("pointerup", function () {
    isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", function () {
    isScratching = false;
});

// Negyedik oldal -> kaparós oldal
const messagesNextButton = document.querySelector(".messages-page .next-button");

messagesNextButton.addEventListener("click", function () {
    document.getElementById("messages-page").hidden = true;
    scratchPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

    requestAnimationFrame(setupScratchCard);
});

// Kaparós oldal -> előző oldal
document.querySelector(".scratch-back-button").addEventListener("click", function () {
    scratchPage.hidden = true;
    document.getElementById("messages-page").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});




const storyMessagesPage = document.getElementById("story-messages-page");

// Kaparós oldal -> új történetoldal
document.querySelector(".scratch-next-button").addEventListener("click", function () {
    scratchPage.hidden = true;
    storyMessagesPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Történetoldal -> kaparós oldal
document.querySelector(".story-messages-back").addEventListener("click", function () {
    storyMessagesPage.hidden = true;
    scratchPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Történetoldal -> záróoldal
document.querySelector(".story-messages-next").addEventListener("click", function () {
    storyMessagesPage.hidden = true;
    scratchFinishPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Záróoldal -> történetoldal
document.querySelector(".finish-back-button").addEventListener("click", function () {
    scratchFinishPage.hidden = true;
    storyMessagesPage.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
});
