/* ==========================================================
   CAROUSEL STATE
========================================================== */

let activeProjectTab = "featured";

let embla = null;

let emblaAutoplay = null;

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

        createProjectsStats(),

        createProjectTabs(),

        createProjectsCarousel()

    );

    initializeEmbla();

}

/* ==========================================================
   HEADER
========================================================== */

function createProjectsHeader() {

    const header = createElement(

        "div",

        "section-header"

    );

    header.innerHTML = `

        <span class="section-subtitle">

            Portfolio

        </span>

        <h2 class="section-title">

            Projects & Case Studies

        </h2>

        <p class="section-description">

            Building enterprise applications, crafting intuitive user experiences,
            and developing AI-powered solutions across Frontend Engineering,
            UI/UX Design and Artificial Intelligence.

        </p>

    `;

    return header;

}

/* ==========================================================
   STATS
========================================================== */

function createProjectsStats() {

    const stats = createElement(

        "div",

        "projects-stats"

    );

    [

        {

            value:"15+",

            label:"Projects"

        },

        {

            value:"4",

            label:"Domains"

        },

        {

            value:"4+",

            label:"Years Experience"

        }

    ].forEach(item=>{

        const card=createElement(

            "div",

            "card project-stat"

        );

        card.innerHTML=`

            <h3>${item.value}</h3>

            <p>${item.label}</p>

        `;

        stats.appendChild(card);

    });

    return stats;

}

/* ==========================================================
   TABS
========================================================== */

function createProjectTabs(){

    const wrapper=createElement(

        "div",

        "project-tabs"

    );

    [

        {

            id:"featured",

            label:"⭐ Featured"

        },

        {

            id:"frontend",

            label:"💻 Frontend"

        },

        {

            id:"uiux",

            label:"🎨 UI/UX"

        },

        {

            id:"ai",

            label:"🤖 AI"

        }

    ].forEach(tab=>{

        const button=createElement(

            "button",

            "project-tab",

            tab.label

        );

        button.dataset.tab=tab.id;

        if(tab.id==="featured"){

            button.classList.add(

                "active"

            );

        }

        button.addEventListener(

            "click",

            changeProjectTab

        );

        wrapper.appendChild(

            button

        );

    });

    return wrapper;

}

/* ==========================================================
   CAROUSEL
========================================================== */

function createProjectsCarousel(){

    const wrapper=createElement(

        "div",

        "embla"

    );

    wrapper.innerHTML=`

        <button
            class="embla-prev"
            aria-label="Previous">

            <i class="fa-solid fa-chevron-left"></i>

        </button>

        <div class="embla__viewport">

            <div
                class="embla__container"
                id="carousel-track">

            </div>

        </div>

        <button
            class="embla-next"
            aria-label="Next">

            <i class="fa-solid fa-chevron-right"></i>

        </button>

        <div
            class="embla-dots"
            id="carousel-dots">

        </div>

    `;

    return wrapper;

}

/* ==========================================================
   PROJECT IDS
========================================================== */

function getProjectIds(){

    switch(activeProjectTab){

        case "frontend":

            return portfolio.projects.frontend;

        case "uiux":

            return portfolio.projects.uiux;

        case "ai":

            return [

                ...portfolio.projects.automation,

                ...portfolio.projects.machineLearning,

                ...portfolio.projects.deepLearning,

                ...portfolio.projects.generativeAI

            ];

        default:

            return portfolio.projects.featured;

    }

}

/* ==========================================================
   INITIALIZE EMBLA
========================================================== */

function initializeEmbla() {

   if (embla) {

        embla.destroy();

        embla = null;

    }

    renderProjectsByTab();

    const viewport = $(".embla__viewport");

    embla = EmblaCarousel(

        viewport,

        {

            loop: true,

            align: "start",

            skipSnaps: false,

            dragFree: false,

        }

    );

    $(".embla-prev").addEventListener(
        "click",
        () => embla.scrollPrev()
    );

    $(".embla-next").addEventListener(
        "click",
        () => embla.scrollNext()
    );

        embla.on(

            "select",

            updateDots

        );

        embla.on(

        "pointerDown",

        stopAutoplay

    );

    embla.on(

        "pointerUp",

        startAutoplay

    );

    embla.on(

        "reInit",

        updateDots

    );

    createDots();

    startAutoplay();

    const carousel = document.querySelector(

        ".embla"

    );

    carousel.addEventListener(

        "mouseenter",

        stopAutoplay

    );

    carousel.addEventListener(

        "mouseleave",

        startAutoplay

    );

}

/* ==========================================================
   TAB CHANGE
========================================================== */

function changeProjectTab(event){

    document

        .querySelectorAll(

            ".project-tab"

        )

        .forEach(button=>{

            button.classList.remove(

                "active"

            );

        });

    event.currentTarget.classList.add(

        "active"

    );

    activeProjectTab =

        event.currentTarget.dataset.tab;

    renderProjectsByTab();

    requestAnimationFrame(() => {

        startAutoplay();

    });

}

/* ==========================================================
   RENDER CURRENT TAB
========================================================== */

function renderProjectsByTab(){

    const container = $("#carousel-track");

    clearElement(

        container

    );

    getProjectIds().forEach(id=>{

        const slide = createElement(

            "div",

            "embla__slide"

        );

        slide.appendChild(

            createProjectCard(

                portfolio.projects.items[id]

            )

        );

        container.appendChild(

            slide

        );

    });

    if(embla){

        embla.reInit();

        createDots();

    }

}

/* ==========================================================
   DOTS
========================================================== */

function createDots(){

    const dots = $("#carousel-dots");

    clearElement(

        dots

    );

    embla.scrollSnapList().forEach((_,index)=>{

        const button = createElement(

            "button",

            "carousel-dot"

        );

        button.addEventListener(

            "click",

            ()=>{

                embla.scrollTo(

                    index

                );

            }

        );

        dots.appendChild(

            button

        );

    });

    updateDots();

}

/* ==========================================================
   UPDATE DOTS
========================================================== */

function updateDots(){

    const dots = document.querySelectorAll(

        ".carousel-dot"

    );

    dots.forEach((dot,index)=>{

        dot.classList.toggle(

            "active",

            index === embla.selectedScrollSnap()

        );

    });

}

/* ==========================================================
   AUTOPLAY
========================================================== */

function startAutoplay() {

    stopAutoplay();

    emblaAutoplay = setInterval(() => {

        if (

            embla &&

            !document.hidden

        ){

            embla.scrollNext();

        }

    }, 6000);

}

function stopAutoplay() {

    if (emblaAutoplay) {

        clearInterval(

            emblaAutoplay

        );

    }

}

/* ==========================================================
   KEYBOARD NAVIGATION
========================================================== */

document.addEventListener(

    "keydown",

    event => {

        if (!embla) return;
        const active = document.activeElement;

        if (

            active &&

            active.closest &&

            active.closest(".embla")

        ) {

            if (event.key === "ArrowLeft") {

                embla.scrollPrev();

            }

            if (event.key === "ArrowRight") {

                embla.scrollNext();

            }

        }

    }

);

/* ==========================================================
   WINDOW RESIZE
========================================================== */

window.addEventListener(

    "resize",

    () => {

        if (embla) {

           requestAnimationFrame(() => {

                embla.reInit();

                createDots();

            });

        }

    }

);

/* ==========================================================
   PROJECT CARD
========================================================== */

function createProjectCard(project) {

    const card = createElement(

        "article",

        "project-card card"

    );

    card.setAttribute(

        "aria-labelledby",

        `project-${project.id}`

    );

    card.innerHTML = `

        <div class="project-header">

            <span class="project-category">

                ${project.category}

            </span>

            <span class="project-status">

                ${project.status}

            </span>

        </div>

        <h3
            id="project-${project.id}"
            class="project-title">

            ${project.title}

        </h3>

        <h4 class="project-subtitle">

            ${project.subtitle}

        </h4>

        <p class="project-overview">

            ${project.overview}

        </p>

        ${project.highlights?.length ? `

            <ul class="project-highlights">

                ${project.highlights.map(item => `

                    <li>

                        <i class="fa-solid fa-circle-check"></i>

                        <span>

                            ${item}

                        </span>

                    </li>

                `).join("")}

            </ul>

        ` : ""}

        <div class="project-tags">

            ${project.technologies.map(tech => `

                <span class="tag">

                    ${tech}

                </span>

            `).join("")}

        </div>

    `;

    return card;

}

/* ==========================================================
   DESTROY
========================================================== */

function destroyEmbla() {

    stopAutoplay();

    if (embla) {

        embla.destroy();

        embla = null;

    }

}

/* ==========================================================
   CLEANUP
========================================================== */

window.addEventListener(

    "beforeunload",

    destroyEmbla

);