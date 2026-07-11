/**
 * ==========================================================
 * Header Renderer
 * ==========================================================
 */

"use strict";

function renderHeader() {

    const header = $("#header");

    if (!header) return;

    clearElement(header);

    header.className = "header";

    const container = createElement("div", "container");

    const nav = createElement("nav", "navbar");

    /* ==========================================
       LOGO
    ========================================== */

    const logo = document.createElement("a");

    logo.href = "#hero";

    logo.className = "logo";

    logo.setAttribute(
        "aria-label",
        "Go to Home section"
    );

    logo.innerHTML = `

        ${portfolio.personal.firstName}

        <span>.</span>

    `;

    /* ==========================================
       NAVIGATION
    ========================================== */

    const menu = createElement(

        "ul",

        "nav-menu"

    );

    menu.id = "nav-menu";

    portfolio.navigation.forEach(item => {

        const li = document.createElement("li");

        const link = document.createElement("a");

        link.href = item.href;

        link.className = "nav-link";

        link.dataset.section = item.href;

        link.textContent = item.label;

        li.appendChild(link);

        menu.appendChild(li);

    });

    /* ==========================================
       RESUME BUTTON
    ========================================== */

    const resume = document.createElement("a");

    resume.href = portfolio.personal.resume;

    resume.target = "_blank";

    resume.rel = "noopener noreferrer";

    resume.setAttribute(
        "aria-label",
        "Download Resume (opens in a new tab)"
    );

    resume.className = "btn btn-primary nav-resume";

    resume.innerHTML = `

        <i class="fa-solid fa-download" aria-hidden="true"></i>

        Resume

    `;

    /* ==========================================
       RIGHT SIDE
    ========================================== */

    const right = createElement(

        "div",

        "nav-right"

    );

    right.appendChild(menu);

    right.appendChild(resume);

    /* ==========================================
       HAMBURGER
    ========================================== */

const hamburger = createElement(
    "div",
    "hamburger"
);

hamburger.id = "hamburger";

hamburger.setAttribute("role", "button");
hamburger.setAttribute("tabindex", "0");
hamburger.setAttribute("aria-label", "Toggle Navigation");
hamburger.setAttribute("aria-expanded", "false");

hamburger.innerHTML = `

    <span></span>

    <span></span>

    <span></span>

`;

    /* ==========================================
       APPEND
    ========================================== */

    nav.appendChild(logo);

    nav.appendChild(right);

    nav.appendChild(hamburger);

    container.appendChild(nav);

    header.appendChild(container);

}
