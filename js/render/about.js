/**
 * ==========================================================
 * About Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   ABOUT
========================================================== */

function renderAbout() {

    const container = $("#about-content");

    if (!container) return;

    clearElement(container);

    container.className = "about";

    container.append(

        createAboutHeader(),

        createAboutGrid()

    );

}

/* ==========================================================
   HEADER
========================================================== */

function createAboutHeader() {

    const header = createElement(

        "div",

        "section-header"

    );

    header.innerHTML = `

        <span class="section-subtitle">

            About Me

        </span>

        <h2 class="section-title">

            ${portfolio.about.title}

        </h2>

        <p class="section-description">

            ${portfolio.about.subtitle}

        </p>

    `;

    return header;

}

/* ==========================================================
   GRID
========================================================== */

function createAboutGrid() {

    const grid = createElement(

        "div",

        "about-grid"

    );

    grid.append(

        createAboutContent(),

        createAboutSidebar()

    );

    return grid;

}

/* ==========================================================
   LEFT CONTENT
========================================================== */

function createAboutContent() {

    const content = createElement(

        "div",

        "about-content"

    );

    portfolio.about.paragraphs.forEach(text => {

        content.appendChild(

            createElement(

                "p",

                "",

                text

            )

        );

    });

    content.appendChild(

        createTechnologyTags()

    );

    return content;

}

/* ==========================================================
   TECHNOLOGY TAGS
========================================================== */

function createTechnologyTags() {

    const wrapper = createElement(

        "div",

        "technology-tags"

    );

    portfolio.about.technologies.forEach(item => {

        wrapper.appendChild(

            createElement(

                "span",

                "tag",

                item

            )

        );

    });

    return wrapper;

}

/* ==========================================================
   SIDEBAR
========================================================== */

function createAboutSidebar() {

    const sidebar = createElement(

        "div",

        "about-cards"

    );

    sidebar.append(

        createExperienceCard(),

        createEducationCard()

    );

    return sidebar;

}

/* ==========================================================
   EXPERIENCE CARD
========================================================== */

function createExperienceCard() {

    const card = createElement(

        "div",

        "card"

    );

    const icon = createElement(

        "div",

        "icon-box"

    );

    icon.appendChild(

        createIcon(

            "fa-solid fa-briefcase"

        )

    );

    const title = createElement(

        "h3",

        "card-title",

        "Experience"

    );

    const list = createElement(

        "ul",

        "info-list"

    );

    portfolio.experience.forEach(item => {

        list.appendChild(

            createElement(

                "li",

                "",

                item.role

            )

        );

    });

    card.append(

        icon,

        title,

        list

    );

    return card;

}

/* ==========================================================
   EDUCATION CARD
========================================================== */

function createEducationCard() {

    const card = createElement(

        "div",

        "card"

    );

    const icon = createElement(

        "div",

        "icon-box"

    );

    icon.appendChild(

        createIcon(

            "fa-solid fa-graduation-cap"

        )

    );

    const title = createElement(

        "h3",

        "card-title",

        "Education"

    );

    const list = createElement(

        "ul",

        "info-list"

    );

    portfolio.education.forEach(item => {

        list.appendChild(

            createElement(

                "li",

                "",

                item.degree

            )

        );

    });

    card.append(

        icon,

        title,

        list

    );

    return card;

}