/**
 * ==========================================================
 * Hero Renderer
 * ==========================================================
 */

"use strict";

function renderHero() {

    const hero = $("#hero-content");

    if (!hero) return;

    clearElement(hero);

    hero.className = "hero";

    const grid = createElement("div", "hero-grid");

    grid.appendChild(createHeroContent());

    grid.appendChild(createHeroImage());

    hero.appendChild(grid);

}

/* ==========================================================
   LEFT CONTENT
========================================================== */

function createHeroContent() {

    const left = createElement("div", "hero-text");

    left.append(

        //createHeroBadge(),

        createHeroGreeting(),

        createHeroName(),

        createHeroTitle(),

        createHeroHeading(),

        createHeroDescription(),

        createHeroHighlights(),

        //createHeroButtons(),

        createHeroSocial(),

        //createHeroStats()

    );

    return left;

}

/* ==========================================================
   BADGE
========================================================== */

function createHeroBadge() {

    return createElement(

        "div",

        "hero-badge",

        portfolio.hero.badge

    );

}

/* ==========================================================
   GREETING
========================================================== */

function createHeroGreeting() {

    return createElement(

        "p",

        "hero-greeting",

        portfolio.personal.greeting

    );

}

/* ==========================================================
   NAME
========================================================== */

function createHeroName() {

    return createElement(

        "h1",

        "hero-name",

        portfolio.personal.fullName

    );

}

/* ==========================================================
   TITLE (Typing Effect)
========================================================== */

function createHeroTitle() {

    return createElement(

        "h2",

        "hero-title",

        portfolio.hero.titles[0]

    );

}

/* ==========================================================
   HEADING
========================================================== */

function createHeroHeading() {

    return createElement(

        "h3",

        "hero-heading",

        portfolio.hero.heading

    );

}

/* ==========================================================
   DESCRIPTION
========================================================== */

function createHeroDescription() {

    return createElement(

        "p",

        "hero-description",

        portfolio.hero.description

    );

}

/* ==========================================================
   HIGHLIGHTS
========================================================== */

function createHeroHighlights() {

    const wrapper = createElement(

        "div",

        "hero-highlights"

    );

    portfolio.hero.highlights.forEach(text => {

        const item = createElement(

            "div",

            "hero-highlight"

        );

        const icon = createIcon(

            "fa-solid fa-circle-check"

        );

        icon.setAttribute("aria-hidden", "true");

        const span = createElement(

            "span",

            "",

            text

        );

        item.append(

            icon,

            span

        );

        wrapper.appendChild(item);

    });

    return wrapper;

}

/* ==========================================================
   BUTTONS
========================================================== */

function createHeroButtons() {

    const wrapper = createElement(

        "div",

        "hero-buttons"

    );

    portfolio.hero.buttons.forEach(button => {

        const link = document.createElement("a");

        link.className =

            button.action === "resume"

            ? "btn btn-primary"

            : "btn btn-secondary";

        link.innerHTML = `

            <i class="${button.icon}"></i>

            ${button.label}

        `;

        if(button.action==="resume"){

            link.href = portfolio.personal.resume;

            link.target = "_blank";

        }

        else{

            link.href = button.action;

        }

        wrapper.appendChild(link);

    });

    return wrapper;

}

/* ==========================================================
   SOCIAL
========================================================== */

function createHeroSocial() {

    const wrapper = createElement(
        "div",
        "hero-social"
    );

    [
        [
            "fab fa-github",
            portfolio.social.github
        ],
        [
            "fab fa-linkedin",
            portfolio.social.linkedin
        ],
        [
            "fa-solid fa-envelope",
            portfolio.social.email
        ]
    ].forEach(([icon, url]) => {

        const link = document.createElement("a");

        link.href = url;
        link.target = "_blank";

        // Security
        link.rel = "noopener noreferrer";

        // Accessibility
        link.setAttribute(
            "aria-label",
            icon.includes("github")
                ? "GitHub Profile"
                : icon.includes("linkedin")
                    ? "LinkedIn Profile"
                    : "Send Email"
        );

        link.appendChild(
            createIcon(icon)
        );

        wrapper.appendChild(link);

    });

    return wrapper;
}

/* ==========================================================
   STATS
========================================================== */

function createHeroStats(){

    const grid = createElement(

        "div",

        "hero-stats"

    );

    portfolio.hero.statistics.forEach(stat=>{

        const card = createElement(

            "div",

            "card stat-card"

        );

        const number = createElement(

            "span",

            "stat-number",

            stat.number

        );

        const label = createElement(

            "span",

            "stat-label",

            stat.label

        );

        card.append(

            number,

            label

        );

        grid.appendChild(card);

    });

    return grid;

}

/* ==========================================================
   IMAGE
========================================================== */

function createHeroImage(){

    const right = createElement(

        "div",

        "hero-image"

    );

    const wrapper = createElement(

        "div",

        "profile-wrapper"

    );

    const circle = createElement(

        "div",

        "profile-circle"

    );

    circle.appendChild(

        createImage(

            portfolio.personal.profileImage,

            `${portfolio.personal.fullName} - Frontend Engineer`

        )

    );

    wrapper.appendChild(circle);



    right.append(

        wrapper,

        createHeroStats()

    );

    return right;

}

/* ==========================================================
   FLOATING BADGE
========================================================== */

function createFloatingBadge(skill){

    const badge = createElement(

        "div",

        `floating-badge ${skill.name.toLowerCase()}`

    );

    badge.innerHTML = `

        <i class="${skill.icon}"></i>

        <span>${skill.name}</span>

    `;

    return badge;

}