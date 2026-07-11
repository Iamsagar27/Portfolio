/**
 * ==========================================================
 * Contact Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   CONTACT
========================================================== */

function renderContact() {

    const container = $("#contact-content");

    if (!container) return;

    clearElement(container);

    container.className = "contact";

    container.append(

        createContactHeader(),

        createContactGrid()

    );

}

/* ==========================================================
   HEADER
========================================================== */

function createContactHeader() {

    const header = createElement(

        "div",

        "section-header"

    );

    header.innerHTML = `

        <span class="section-subtitle">

            Contact

        </span>

        <h2 class="section-title">

            Let's Build Something Amazing

        </h2>

        <p class="section-description">

            I'm always interested in discussing new opportunities,
            freelance projects and innovative ideas.

        </p>

    `;

    return header;

}

/* ==========================================================
   GRID
========================================================== */

function createContactGrid() {

    const grid = createElement(

        "div",

        "contact-grid"

    );

    grid.append(

        createContactInfo(),

        createContactForm()

    );

    return grid;

}

/* ==========================================================
   CONTACT INFO
========================================================== */

function createContactInfo() {

    const wrapper = createElement(

        "div",

        "contact-info"

    );

    wrapper.append(

        createContactCard(

            "fa-solid fa-envelope",

            "Email",

            portfolio.contact.email,

            portfolio.social.email

        ),

        createContactCard(

            "fa-solid fa-phone",

            "Phone",

            portfolio.contact.phone,

            `tel:${portfolio.contact.phone}`

        ),

        createContactCard(

            "fa-solid fa-location-dot",

            "Location",

            portfolio.contact.location,
            
            portfolio.contact.locationLink
        ),

        createAvailabilityCard()

    );

    return wrapper;

}

/* ==========================================================
   CONTACT CARD
========================================================== */

function createContactCard(icon, title, value, link) {

    const card = createElement(
        "div",
        "card contact-card"
    );

    const header = createElement(
        "div",
        "contact-card-header"
    );

    const iconBox = createElement(
        "div",
        "icon-box"
    );

    iconBox.appendChild(
        createIcon(icon)
    );

    const content = createElement(
        "div",
        "contact-card-content"
    );

    const heading = createElement(
        "h3",
        "card-title",
        title
    );

    let valueElement;

    if (link && link !== "#") {

        valueElement = document.createElement("a");
        valueElement.href = link;

        if (link.startsWith("http")) {

            valueElement.target = "_blank";

            valueElement.rel = "noopener noreferrer";

        }

    } else {

        valueElement = document.createElement("p");

    }

    valueElement.className = "contact-value";
    valueElement.textContent = value;

    content.append(
        heading,
        valueElement
    );

    header.append(
        iconBox,
        content
    );

    card.appendChild(header);

    return card;

}

/* ==========================================================
   AVAILABLE
========================================================== */

function createAvailabilityCard(){

    const card = createElement(

        "div",

        "card availability-card"

    );

    card.innerHTML = `

        <span class="badge badge-success">

            Available for Work

        </span>

        <h3 class="card-title">

            Available for Opportunities

        </h3>

        <p class="card-description">

            Open to Full-Time opportunities,
            remote work and freelance projects.

        </p>

    `;

    return card;

}

/* ==========================================================
   CONTACT FORM
========================================================== */

function createContactForm(){

    const form = document.createElement("form");

    form.id = "contact-form";

    form.className = "card contact-form";

    form.noValidate = true;

    form.innerHTML=`

        <div class="form-group">

        <input
            id="name"
            class="form-control"
            type="text"
            name="name"
            placeholder="Your Name"
            autocomplete="name"
            required>

        </div>

        <div class="form-group">

            <input
                id="email"
                class="form-control"
                type="email"
                name="email"
                placeholder="Email Address"
                autocomplete="email"
                required>

        </div>

        <div class="form-group">

            <input
                id="subject"
                class="form-control"
                type="text"
                name="subject"
                placeholder="Subject"
                required>

        </div>

        <div class="form-group">

            <textarea
                id="message"
                class="form-control"
                name="message"
                placeholder="Message"
                required></textarea>

        </div>

        <button
            class="btn btn-primary"
            type="submit">

            <i class="fa-solid fa-paper-plane"></i>

            Send Message

        </button>

        <p
            id="form-message"
            class="form-message"
            aria-live="polite">
        </p>

    `;

    return form;

}