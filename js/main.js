/**
 * ==========================================================
 * Main Entry Point
 * Initializes the Portfolio Application
 * ==========================================================
 */

"use strict";

/* ==========================================================
   APPLICATION INITIALIZATION
========================================================== */

document.addEventListener("DOMContentLoaded", init);

/* ==========================================================
   INIT
========================================================== */

function init() {

    initializeSEO();

    renderPortfolio();

    initializeNavigation();

    initializeAnimations();

    initializeTypingEffect();

    initializeContactForm();

}

/* ==========================================================
   SEO
========================================================== */

function initializeSEO() {

    document.title = portfolio.seo.title;

    document
        .querySelector('meta[name="description"]')
        ?.setAttribute(
            "content",
            portfolio.seo.description
        );

    document
        .querySelector('meta[name="keywords"]')
        ?.setAttribute(
            "content",
            portfolio.seo.keywords.join(", ")
        );

    document
        .querySelector('meta[name="author"]')
        ?.setAttribute(
            "content",
            portfolio.seo.author
        );

}