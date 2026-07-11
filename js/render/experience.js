/**
 * ==========================================================
 * Experience Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   EXPERIENCE
========================================================== */

function renderExperience() {

    const container = $("#experience-content");

    if (!container) return;

    clearElement(container);

    container.className = "experience";

    container.append(

        createExperienceHeader(),

        createExperienceTimeline()

    );

}

/* ==========================================================
   HEADER
========================================================== */

function createExperienceHeader() {

    const header = createElement(

        "div",

        "section-header"

    );

    header.innerHTML = `

        <span class="section-subtitle">

            Experience

        </span>

        <h2 class="section-title">

            Professional Journey

        </h2>

        <p class="section-description">

            Building enterprise applications and delivering
            scalable frontend solutions.

        </p>

    `;

    return header;

}

/* ==========================================================
   TIMELINE
========================================================== */

function createExperienceTimeline() {

    const timeline = createElement(

        "div",

        "timeline"

    );

    portfolio.experience.forEach(item => {

        timeline.appendChild(

            createTimelineItem(item)

        );

    });

    return timeline;

}

/* ==========================================================
   TIMELINE ITEM
========================================================== */

function createTimelineItem(item) {

    const wrapper = createElement(

        "div",

        "timeline-item"

    );

    const dot = createElement(

        "div",

        "timeline-dot"

    );

    const card = createTimelineCard(item);

    wrapper.append(

        dot,

        card

    );

    return wrapper;

}

/* ==========================================================
   TIMELINE CARD
========================================================== */

function createTimelineCard(item) {

    const card = createElement(

        "div",

        "card timeline-card"

    );


    /* Role */

    const role = createElement(

        "h3",

        "card-title",

        item.role

    );

    /* Company */

    const company = createElement(

        "h4",

        "company-name",

        item.company

    );

    /* Meta Information */

    const metaParts = [];

    if (item.duration) {
        metaParts.push(item.duration);
    }

    if (item.location) {
        metaParts.push(item.location);
    }

    const meta = createElement(

        "p",

        "company-meta",

        metaParts.join(" | ")

    );

    /* Description */

    const description = createElement(

        "p",

        "card-description",

        item.description

    );

    card.append(

        role,

        company,

        meta,

        description

    );

    /* Responsibilities */

    if (

        item.responsibilities?.length

    ) {

        card.appendChild(

            createResponsibilities(

                item.responsibilities

            )

        );

    }

    /* Technologies */

    if (

        item.technologies?.length

    ) {

        card.appendChild(

            createTechnologyGroup(

                item.technologies

            )

        );

    }

    return card;

}

/* ==========================================================
   RESPONSIBILITIES
========================================================== */

function createResponsibilities(items) {

    const list = createElement(

        "ul",

        "responsibility-list"

    );

    items.forEach(text => {

        const li = document.createElement("li");

        li.textContent = text;

        list.appendChild(li);

    });

    return list;

}

/* ==========================================================
   TECHNOLOGIES
========================================================== */

function createTechnologyGroup(technologies) {

    const wrapper = createElement(

        "div",

        "technology-tags"

    );

    technologies.forEach(tech => {

        wrapper.appendChild(

            createElement(

                "span",

                "tag",

                tech

            )

        );

    });

    return wrapper;

}