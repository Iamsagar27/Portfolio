/**
 * ==========================================================
 * Navigation
 * ==========================================================
 */

"use strict";

/* ==========================================================
   INITIALIZE NAVIGATION
========================================================== */

function initializeNavigation() {

    initializeMobileMenu();

    initializeStickyHeader();

    initializeActiveNavigation();

    initializeSmoothScrolling();

    initializeScrollProgress();

    initializeBackToTop();

}

/* ==========================================================
   MOBILE MENU
========================================================== */

function initializeMobileMenu() {

    const hamburger = $("#hamburger");

    const menu = $("#nav-menu");

    const right = document.querySelector(".nav-right");

    if (!hamburger || !menu || !right) return;

    function closeMenu() {

        right.classList.remove("active");

        hamburger.classList.remove("active");

        document.body.classList.remove("menu-open");

        hamburger.setAttribute("aria-expanded", "false");

    }

    hamburger.addEventListener("click", () => {

        const isOpen = right.classList.toggle("active");

        hamburger.classList.toggle("active");

        document.body.classList.toggle("menu-open", isOpen);

        hamburger.setAttribute("aria-expanded", isOpen);

    });

    hamburger.addEventListener("keydown", e => {

        if (e.key === "Enter" || e.key === " ") {

            e.preventDefault();

            hamburger.click();

        }

    });

    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            closeMenu();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            closeMenu();

        }

    });

}

/* ==========================================================
   STICKY HEADER
========================================================== */

function initializeStickyHeader() {

    const header = $("#header");

    if (!header) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    });

}

/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll("main section");

    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const id = "#" + entry.target.id;

                navLinks.forEach(link => {

                    const isActive = link.dataset.section === id;

                    link.classList.toggle(
                        "active",
                        isActive
                    );

                    if (isActive) {

                        link.setAttribute(
                            "aria-current",
                            "page"
                        );

                    } else {

                        link.removeAttribute(
                            "aria-current"
                        );

                    }

                });

            });

        },

        {

            threshold: 0.45

        }

    );

    sections.forEach(section => observer.observe(section));

}

/* ==========================================================
   SMOOTH SCROLL
========================================================== */

function initializeSmoothScrolling() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", e => {

            const target = document.querySelector(

                link.getAttribute("href")

            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

            target.setAttribute(
                "tabindex",
                "-1"
            );

            target.focus({
                preventScroll:true
            });

        });

    });

}

/* ==========================================================
   SCROLL PROGRESS
========================================================== */

function initializeScrollProgress() {

    const progress = $("#scroll-progress");

    if (!progress) return;

    window.addEventListener("scroll", () => {

        const totalHeight =

            document.documentElement.scrollHeight -

            window.innerHeight;

        const progressWidth =

            (window.scrollY / totalHeight) * 100;

        progress.style.width = progressWidth + "%";

    });

}

/* ==========================================================
   BACK TO TOP
========================================================== */

function initializeBackToTop() {

    const button = $("#back-to-top");

    if (!button) return;

    window.addEventListener("scroll", () => {

        button.classList.toggle(

            "show",

            window.scrollY > 500

        );

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}