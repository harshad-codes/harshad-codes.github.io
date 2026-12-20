async function loadProjects() {
    const box = document.querySelector("#project-list");

    try {
        const res = await fetch("data/projects.json");
        const projects = await res.json();

        box.innerHTML = projects.map(p => `
            <article class="card">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <small>${p.tech.join(" | ")}</small>
                <br>
                <a href="${p.link}" target="_blank" rel="noopener noreferrer">View Project</a>
            </article>
        `).join("");

    } catch (err) {
        box.textContent = "Could not load projects.";
        console.error("Error loading projects:", err);
    }
}

loadProjects();

/* ==========================================================================
   Hero Typing Effect
   Cycles through roles with typing and deleting animation.
   Respects the user's prefers-reduced-motion setting.
   ========================================================================== */
function initHeroTypingEffect() {
    // Edit the words below to change the typing text
    const roles = [
        "Aspiring Full Stack Developer",
        "Java Programmer",
        "Java Backend Enthusiast",
        "Problem Solver",
        "Learning Data Structures & Algorithms"
    ];

    const roleEl = document.querySelector("#typed-role");
    if (!roleEl) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        roleEl.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const typeSpeed = 75;
    const deleteSpeed = 42;
    const holdDuration = 1700;
    const nextRolePause = 350;

    function tick() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex -= 1;
            roleEl.textContent = currentRole.slice(0, charIndex);

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, nextRolePause);
                return;
            }
            setTimeout(tick, deleteSpeed);
        } else {
            charIndex += 1;
            roleEl.textContent = currentRole.slice(0, charIndex);

            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(tick, holdDuration);
                return;
            }
            setTimeout(tick, typeSpeed);
        }
    }

    // Hold the initial role briefly before cycling starts
    setTimeout(tick, holdDuration);
}

initHeroTypingEffect();