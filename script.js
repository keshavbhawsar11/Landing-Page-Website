document.getElementById("year").textContent = new Date().getFullYear();
function typeText(element, text, speed = 80) {
    let index = 0;

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}
const releaseEl = document.getElementById("release-text");
const releaseText =
    "A quiet story of heartbreak.\n" +
    "Emotions laid bare—sadness, frustration, and the weight of letting go.\n" +
    "Through the pain, Alien finds reflection, healing, and the courage to move on.";

setTimeout(() => {
    typeText(releaseEl, releaseText, 30);
}, 1200);

const planets = document.querySelectorAll(".planet-wrapper");
const planetData = [];

let vw = window.innerWidth;
let vh = window.innerHeight;

window.addEventListener("resize", () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
});

planets.forEach((planet) => {
    const size = planet.offsetWidth;

    planetData.push({
        el: planet,
        x: Math.random() * (vw - size),
        y: Math.random() * (vh - size),
        dx: (Math.random() * 0.8 + 0.3) * (Math.random() < 0.5 ? -1 : 1),
        dy: (Math.random() * 0.8 + 0.3) * (Math.random() < 0.5 ? -1 : 1),
        size,
    });
});

function animate() {
    for (let i = 0; i < planetData.length; i++) {
        const p = planetData[i];

        p.x += p.dx;
        p.y += p.dy;

        if (p.x <= 0 || p.x + p.size >= vw) p.dx *= -1;
        if (p.y <= 0 || p.y + p.size >= vh) p.dy *= -1;

        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
    }

    requestAnimationFrame(animate);
}

animate();

const spotifyTracks = [
    "https://open.spotify.com/embed/track/0fCwesCfYz8tljtoXLJBsG",
    "https://open.spotify.com/embed/track/0cgFuz0NIVkvh75yxyIgu0",
    "https://open.spotify.com/embed/track/6vITjpUYfkORVNkpc12haZ",
    "https://open.spotify.com/embed/track/4kxsW2rw0Affi9yGkteXQc",
    "https://open.spotify.com/embed/track/0QlwtA8LLUCTzH6eRzJ1Tb",
    "https://open.spotify.com/embed/track/3MnvKFiehzuuo0WRRZfJsp",
    "https://open.spotify.com/embed/track/2W17cRfdgoplbD5iPUakBo",
    "https://open.spotify.com/embed/track/5o0rbir7UiMhSqGlftK4tW"
];

document.getElementById("previewPlayer").src =
    spotifyTracks[Math.floor(Math.random() * spotifyTracks.length)];

/* ---------------- STARS (OPTIMIZED) ---------------- */
const starContainer = document.querySelector(".stars");
const STAR_COUNT = 250;
const fragment = document.createDocumentFragment();

for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement("div");
    star.className = "star";

    const size = Math.random() * 2 + 0.5;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    star.style.top = `${Math.random() * 100}vh`;
    star.style.left = `${Math.random() * 100}vw`;

    star.style.opacity = Math.random();
    star.style.animation = `starTwinkle ${Math.random() * 5 + 3}s infinite alternate`;

    fragment.appendChild(star);
}

starContainer.appendChild(fragment);



