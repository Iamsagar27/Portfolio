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

        "about-sidebar"

    );

    portfolio.about.cards.forEach(card => {

        sidebar.appendChild(

            createInfoCard(card)

        );

    });

    return sidebar;

}

function createInfoCard(card) {

    const wrapper = createElement(

        "div",

        "card about-card"

    );

    wrapper.innerHTML = `

    <div class="about-card-header">

        <div class="about-card-icon">

            <i class="${card.icon}"></i>

        </div>

        <h3>

            ${card.title}

        </h3>

    </div>

        <ul class="about-card-list">

            ${card.items.map(item => `

                <li>

                    <i class="fa-solid fa-circle-check"></i>

                    <span>${item}</span>

                </li>

            `).join("")}

        </ul>

    `;

    return wrapper;

}