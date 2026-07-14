/**
 * ==========================================================
 * Skills Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   SKILLS
========================================================== */

function renderSkills() {

    const container = $("#skills-content");

    if (!container) return;

    clearElement(container);

    container.className = "skills";

    container.append(

        createSkillsHeader(),

        createSkillsGrid()

    );

}

/* ==========================================================
   HEADER
========================================================== */

function createSkillsHeader() {

    const header = createElement(

        "div",

        "section-header"

    );

    header.innerHTML = `

        <span class="section-subtitle">

            Skills

        </span>

        <h2 class="section-title">

            Technical Expertise

        </h2>

        <p class="section-description">

            Technologies, frameworks and tools I use to build
            modern enterprise applications.

        </p>

    `;

    return header;

}

/* ==========================================================
   GRID
========================================================== */

function createSkillsGrid() {

    const grid = createElement(

        "div",

        "skills-grid"

    );

    grid.append(

        createSkillCard(
            "Frontend Engineering",
            "fab fa-angular",
            portfolio.skills.frontend
        ),

        createSkillCard(
            "Backend & Development Tools",
            "fa-solid fa-server",
            portfolio.skills.backend
        ),

        createSkillCard(
            "UI/UX Design",
            "fa-solid fa-palette",
            portfolio.skills.design
        ),

        createSkillCard(
            "AI & Emerging Tech",
            "fa-solid fa-brain",
            portfolio.skills.ai
        )

    );

    return grid;

}

/* ==========================================================
   CATEGORY
========================================================== */

function createSkillCard(

    title,

    icon,

    skills

) {

    const card = createElement(

        "div",

        "card skill-category"

    );

    const header = createSkillHeader(

        title,

        icon

    );

    const list = createElement(

        "div",

        "skills-list"

    );

    skills.forEach(skill => {

        list.appendChild(

            createSkillItem(skill)

        );

    });

    card.append(

        header,

        list

    );

    return card;

}

/* ==========================================================
   HEADER
========================================================== */

function createSkillHeader(

    title,

    icon

) {

    const wrapper = createElement(

        "div",

        "category-header"

    );

    const iconBox = createElement(

        "div",

        "icon-box"

    );

    iconBox.appendChild(

        createIcon(icon)

    );

    const heading = createElement(

        "h3",

        "",

        title

    );

    wrapper.append(

        iconBox,

        heading

    );

    return wrapper;

}

/* ==========================================================
   ITEM
========================================================== */

function createSkillItem(skill) {

    const item = createElement(

        "div",

        "skill-item"

    );

    const icon = createElement(

        "div",

        "icon-box"

    );

    icon.appendChild(

        createIcon(

            skill.icon

        )

    );

    const content = createElement(

        "div",

        "skill-content"

    );

    const title = createElement(

        "h4",

        "",

        skill.name

    );

    const description = createElement(

        "p",

        "",

        skill.description

    );

    content.append(

        title,

        description

    );

    item.append(

        icon,

        content

    );

    return item;

}