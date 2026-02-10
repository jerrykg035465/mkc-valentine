const container = document.querySelector(".angry-container");

function createEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("angry-emoji");

    // Random horizontal start
    emoji.style.left = Math.random() * window.innerWidth + "px";

    // Random size
    const scale = 0.5 + Math.random() * 0.5;
    emoji.style.width = 40 * scale + "px";
    emoji.style.height = 40 * scale + "px";

    // Add to container
    container.appendChild(emoji);

    // Animate falling using JS (simplest method)
    let top = -50;
    const speed = 2 + Math.random() * 3; // pixels per frame

    function fall() {
        top += speed;
        emoji.style.top = top + "px";

        // Remove when out of screen
        if (top < window.innerHeight + 50) {
            requestAnimationFrame(fall);
        } else {
            emoji.remove();
        }
    }
    fall();
}

// Create new emoji every 500ms
setInterval(createEmoji, 500);
function goBack() {
    window.location.href = "fourth.html"; // redirects to fourth page
}