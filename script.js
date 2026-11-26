
const particles = document.getElementById("particles");
const secretCode = document.getElementById("secretCode");
const checkButton = document.getElementById("checkButton");
const errorMessage = document.getElementById("errorMessage");

const hero = document.querySelector(".hero");
const cardScreen = document.getElementById("cardScreen");

const envelope = document.getElementById("envelope");
const clickHint = document.getElementById("clickHint");
const letterMessage = document.getElementById("letterMessage");

// Background particles
function createParticles() {
    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("div");

        particle.classList.add("particle");
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration =
            (Math.random() * 8 + 7) + "s";
        particle.style.animationDelay =
            Math.random() * 10 + "s";

        particles.appendChild(particle);
    }
}

// Secret code
function checkSecretCode() {
    const enteredCode = secretCode.value;

    if (enteredCode === "2109") {
        errorMessage.classList.remove("show");

        document.body.style.transition = "opacity 1s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            hero.style.display = "none";
            cardScreen.classList.add("active");

            document.body.style.opacity = "1";
        }, 1000);

    } else {
        errorMessage.classList.add("show");

        secretCode.value = "";
        secretCode.focus();
    }
}

// Button
checkButton.addEventListener("click", checkSecretCode);

// Enter key
secretCode.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkSecretCode();
    }
});

// Only numbers
secretCode.addEventListener("input", () => {
    secretCode.value = secretCode.value.replace(/\D/g, "");
    errorMessage.classList.remove("show");
});

// Open envelope
envelope.addEventListener("click", () => {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");
    clickHint.style.opacity = "0";

    setTimeout(() => {
        letterMessage.classList.add("active");
    }, 1200);
});

createParticles();
