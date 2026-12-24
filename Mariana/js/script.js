
// ========================================
// PARTÍCULAS DEL FONDO
// ========================================

const particlesContainer = document.getElementById("particles");

function createParticles() {

    const particleCount = 65;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 4 + 2;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * -duration;
        const opacity = Math.random() * 0.4 + 0.15;

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 120 + 10}%`;

        particle.style.setProperty("--size", `${size}px`);
        particle.style.setProperty("--duration", `${duration}s`);
        particle.style.setProperty("--delay", `${delay}s`);
        particle.style.setProperty("--opacity", opacity);

        particlesContainer.appendChild(particle);
    }
}

createParticles();



// ========================================
// APERTURA DEL SOBRE
// ========================================

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("open-letter");

const welcome = document.getElementById("welcome");
const letterSection = document.getElementById("letter-section");

const sealParticles = document.getElementById("seal-particles");

let isOpening = false;


// Función para esperar entre animaciones

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// Generar partículas doradas

function createSealBurst() {

    const amount = 30;

    for (let i = 0; i < amount; i++) {

        const spark = document.createElement("span");

        spark.classList.add("seal-spark");

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 100 + 30;
        const size = Math.random() * 5 + 2;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        spark.style.setProperty("--spark-x", `${x}px`);
        spark.style.setProperty("--spark-y", `${y}px`);
        spark.style.setProperty("--spark-size", `${size}px`);

        sealParticles.appendChild(spark);

        spark.addEventListener("animationend", () => {
            spark.remove();
        }, { once: true });

    }

}


// Mostrar la carta principal

function showLetter() {

    welcome.hidden = true;
    letterSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            letterSection.classList.add("is-visible");

        });

    });

}


// Secuencia principal

async function openLetter() {

    if (isOpening) return;

    isOpening = true;

    openButton.disabled = true;

    // Respetar las preferencias de accesibilidad

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        showLetter();
        return;

    }

    // 1. Preparar el sobre

    envelope.classList.add("is-opening");
    welcome.classList.add("is-opening");

    await wait(400);


    // 2. Romper el sello dorado

    envelope.classList.add("seal-broken");

    createSealBurst();

    await wait(600);


    // 3. Abrir la solapa

    envelope.classList.add("flap-open");

    await wait(450);

    envelope.classList.add("flap-behind");

    await wait(450);


    // 4. Sacar la carta del sobre

    envelope.classList.add("letter-out");

    await wait(1500);


    // 5. Desvanecer la pantalla inicial

    welcome.classList.add("fade-out");

    await wait(700);


    // 6. Mostrar la carta completa

    showLetter();

}


// Eventos de apertura

envelope.addEventListener("click", openLetter);

openButton.addEventListener("click", openLetter);

