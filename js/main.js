function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function renderProjectCard(project, index) {
    const number = String(index + 1).padStart(2, "0");
    const hasImage = typeof project.image === "string" && project.image.trim() !== "";
    const badgeHtml = project.badge
        ? `<span class="project-badge">${escapeHtml(project.badge)}</span>`
        : "";

    const featuresHtml = Array.isArray(project.features) && project.features.length > 0
        ? `<ul class="project-features">${project.features.map(f => `<li>${escapeHtml(f)}</li>`).join("")}</ul>`
        : "";

    const noteText = typeof project.note === "string" ? project.note.trim() : "";
    const noteLabel = typeof project.noteLabel === "string" ? project.noteLabel.trim() : "";
    const noteHtml = noteText
        ? `<p class="project-note">${noteLabel ? `<span class="project-note-label">${escapeHtml(noteLabel)}:</span> ` : ""}${escapeHtml(noteText)}</p>`
        : "";

    const techHtml = Array.isArray(project.tech) && project.tech.length > 0
        ? `<ul class="project-tech" aria-label="Technology stack">${project.tech.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
        : "";

    const validLinks = Array.isArray(project.links)
        ? project.links.filter(l => l && l.label && l.url)
        : [];
    const linksHtml = validLinks.length > 0
        ? `<div class="project-links">${validLinks.map((link, linkIdx) => {
            const isExternal = /^https?:\/\//i.test(link.url);
            const extAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
            const isPrimary = validLinks.length > 1 && linkIdx === 0;
            const cls = isPrimary ? "project-btn project-btn-primary" : "project-btn project-btn-outline";
            return `<a href="${escapeHtml(link.url)}" class="${cls}"${extAttrs}>${escapeHtml(link.label)}</a>`;
        }).join("")}</div>`
        : "";

    const imageAlt = project.imageAlt || `${project.title} screenshot`;
    const mediaHtml = hasImage
        ? `<div class="project-media"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(imageAlt)}" loading="lazy"></div>`
        : "";

    return `
        <article class="card project-card${hasImage ? " project-card--with-media" : ""}">
            <div class="project-num" aria-hidden="true">${number}</div>
            <div class="project-body">
                <div class="project-head">
                    <div class="project-title-group">
                        ${badgeHtml}
                        <h3>${escapeHtml(project.title)}</h3>
                    </div>
                    ${linksHtml}
                </div>
                <p class="project-desc">${escapeHtml(project.description || "")}</p>
                ${featuresHtml}
                ${noteHtml}
                ${techHtml}
            </div>
            ${mediaHtml}
        </article>
    `;
}

async function loadProjects() {
    const box = document.querySelector("#project-list");
    if (!box) return;

    try {
        const res = await fetch("data/projects.json");
        const projects = await res.json();
        box.innerHTML = projects.map((project, index) => renderProjectCard(project, index)).join("");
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