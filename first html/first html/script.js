// Navigate from first page to second
function goNext() {
    window.location.href = "second.html";
}

// Navigate from basket to third page
function openBasket() {
    window.location.href = "third.html";
}

// Navigate from third page to fourth page
function goNextPage() {
    window.location.href = "fourth.html";
}

// Petal effect
document.addEventListener("DOMContentLoaded", () => {
    const petalContainer = document.querySelector(".petals-container");
    if (!petalContainer) return;

    function createPetal() {
        const petal = document.createElement("div");
        petal.classList.add("petal");

        petal.style.left = Math.random() * 100 + "vw";
        petal.style.animationDuration = 6 + Math.random() * 5 + "s";
        petal.style.opacity = 0.6 + Math.random() * 0.4;
        petal.style.transform = `scale(${0.6 + Math.random()})`;

        petalContainer.appendChild(petal);

        setTimeout(() => petal.remove(), 11000);
    }

    setInterval(createPetal, 600);
});

// Open mail
function openMail() {
    const mailArea = document.querySelector(".mail-area");
    const openMailDiv = document.querySelector(".open-mail");

    mailArea.style.display = "none";
    openMailDiv.style.display = "block";

    const nextBtn = document.querySelector(".next-btn");
    if (nextBtn) {
        nextBtn.style.display = "block";
    }
}

// Go to fourth page
function goNextPage() {
    window.location.href = "fourth.html";
}
const petalContainer = document.querySelector(".petals-container");
let maxPetals = 30;   // maximum petals on screen at once
let currentPetals = 0;

function createPetal() {
    if (currentPetals >= maxPetals) return; // stop adding more

    const petal = document.createElement("div");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 6 + Math.random() * 5 + "s";
    petal.style.opacity = 0.6 + Math.random() * 0.4;
    petal.style.transform = `scale(${0.6 + Math.random()})`;

    petalContainer.appendChild(petal);
    currentPetals++;

    // Remove petal after animation
    setTimeout(() => {
        petal.remove();
        currentPetals--;
    }, 11000);
}

// Generate petals continuously but limited
setInterval(createPetal, 600);
// On fourth page
document.querySelector(".no-btn").addEventListener("click", () => {
    window.location.href = "fifth.html";
});
// Falling angry emojis
const angryContainer = document.querySelector(".angry-container");

function createAngryEmoji() {
    // Wrapper div for vertical movement
    const wrapper = document.createElement("div");
    wrapper.style.position = "absolute";
    wrapper.style.top = "-50px";
    wrapper.style.left = Math.random() * 100 + "vw";
    wrapper.style.width = "40px";
    wrapper.style.height = "40px";

    // Emoji div inside wrapper for swinging
    const emoji = document.createElement("div");
    emoji.classList.add("angry-emoji");

    // Add random side swing duration
    const swingDuration = 2 + Math.random() * 2;
    emoji.style.animation = `swing ${swingDuration}s ease-in-out infinite alternate`;

    wrapper.appendChild(emoji);
    angryContainer.appendChild(wrapper);

    // Random fall speed
    const fallDuration = 4 + Math.random() * 4;
    wrapper.style.animation = `fall ${fallDuration}s linear forwards`;

    // Remove after finished
    setTimeout(() => wrapper.remove(), fallDuration * 1000);
}

// Create emojis continuously
setInterval(createAngryEmoji, 500);
function goBack() {
    window.location.href = "fourth.html"; // redirects to fourth page
}
function goYes() {
    window.location.href = "yes.html";
}
function openGiftPage() {
    window.location.href = "gift.html";
}