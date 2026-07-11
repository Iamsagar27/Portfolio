/**
 * ==========================================================
 * Projects Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   PROJECTS
========================================================== */

function renderProjects() {

    const container = $("#projects-content");

    if (!container) return;

    clearElement(container);

    container.className = "projects";

    container.append(

        createProjectsHeader(),

        createProjectsList()

    );

}

/* ==========================================================
   HEADER
========================================================== */

function createProjectsHeader() {

    const header = createElement("div", "section-header");

    header.innerHTML = `

        <span class="section-subtitle">

            Featured Work

        </span>

        <h2 class="section-title">

            Projects & Case Studies

        </h2>

        <p class="section-description">

            A collection of enterprise applications and frontend
            solutions that demonstrate my experience in Angular,
            UI engineering and scalable architecture.

        </p>

    `;

    return header;

}

/* ==========================================================
   LIST
========================================================== */

function createProjectsList() {

    const list = createElement(

        "div",

        "projects-list"

    );

    portfolio.projects.forEach(project => {

        list.appendChild(

            createProjectCard(project)

        );

    });

    return list;

}

/* ==========================================================
   CARD
========================================================== */

function createProjectCard(project){

    const card=createElement("article","project-card");
        card.setAttribute(
        "aria-labelledby",
        `project-${project.id}`
    );

    card.innerHTML=`

        <h3  id="project-attendance" class="project-title">

            ${project.title}

        </h3>

        <p class="project-overview">

            ${project.overview}

        </p>

        <div class="project-tags">

            ${project.technologies.map(tech=>`

                <span class="tag">

                    ${tech}

                </span>

            `).join("")}

        </div>

    `;

    return card;

}

