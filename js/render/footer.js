/**
 * ==========================================================
 * Footer Renderer
 * ==========================================================
 */

"use strict";

/* ==========================================================
   FOOTER
========================================================== */

function renderFooter() {

    const footer = $("#footer");

    if (!footer) return;

    clearElement(footer);

    footer.className = "footer";

    const container = createElement(

        "div",

        "container"

    );

    const wrapper = createElement(

        "div",

        "footer-wrapper"

    );

    wrapper.append(

        createFooterBrand(),

        createFooterNavigation(),

        createFooterSocial(),

        createFooterBottom()

    );

    container.appendChild(wrapper);

    footer.appendChild(container);

}

/* ==========================================================
   BRAND
========================================================== */

function createFooterBrand() {

    const section = createElement(

        "div",

        "footer-brand"

    );

    const logo = createElement(

        "h2",

        "footer-logo",

        portfolio.personal.fullName

    );

    const text = createElement(

        "p",

        "footer-description",

        "Frontend Engineer building scalable enterprise web applications using Angular, TypeScript and modern web technologies."

    );

    section.append(

        logo,

        text

    );

    return section;

}

/* ==========================================================
   NAVIGATION
========================================================== */

function createFooterNavigation() {

    const section = createElement(

        "div",

        "footer-nav"

    );

    const title = createElement(

        "h3",

        "footer-title",

        "Quick Links"

    );

    const list = createElement(

        "ul",

        "footer-links"

    );

    portfolio.navigation.forEach(item => {

        const li = document.createElement("li");

        const link = document.createElement("a");

        link.href = item.href;

        link.textContent = item.label;

        li.appendChild(link);

        list.appendChild(li);

    });

    section.append(

        title,

        list

    );

    return section;

}

/* ==========================================================
   SOCIAL
========================================================== */

function createFooterSocial() {

    const section = createElement(

        "div",

        "footer-social"

    );

    const title = createElement(

        "h3",

        "footer-title",

        "Connect"

    );

    const icons = createElement(

        "div",

        "footer-social-icons"

    );

    [

        {

            icon:"fab fa-github",

            url:portfolio.social.github

        },

        {

            icon:"fab fa-linkedin",

            url:portfolio.social.linkedin

        },

        {

            icon:"fa-solid fa-envelope",

            url:portfolio.social.email

        }

    ].forEach(item=>{

        const link = document.createElement("a");

        link.href=item.url;

        link.target="_blank";

        link.className="icon-box";

        link.appendChild(

            createIcon(item.icon)

        );

        icons.appendChild(link);

    });

    section.append(

        title,

        icons

    );

    return section;

}

/* ==========================================================
   COPYRIGHT
========================================================== */

function createFooterBottom(){

    const section = createElement(

        "div",

        "footer-bottom"

    );

    const year = new Date().getFullYear();

    section.innerHTML = `

        <p>

            © ${year}
            ${portfolio.personal.fullName}.

            All Rights Reserved.

        </p>

        <p>

            Designed & Developed with
            ❤️ using HTML, CSS & JavaScript.

        </p>

    `;

    return section;

}