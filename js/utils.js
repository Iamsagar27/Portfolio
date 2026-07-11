/**
 * ==========================================================
 * Portfolio Utilities
 * Shared Helper Functions
 * ==========================================================
 */

"use strict";

/* ==========================================================
   DOM
========================================================== */

const $ = (selector) =>
    document.querySelector(selector);

const $$ = (selector) =>
    document.querySelectorAll(selector);

/* ==========================================================
   CREATE ELEMENT
========================================================== */

function createElement(tag, className = "", content = "") {

    const element = document.createElement(tag);

    if (className) {

        element.className = className;

    }

    if (content) {

        element.textContent = content;

    }

    return element;

}

/* ==========================================================
   CREATE ICON
========================================================== */

function createIcon(iconClass) {

    const icon = document.createElement("i");

    icon.className = iconClass;

    return icon;

}

/* ==========================================================
   SET ATTRIBUTES
========================================================== */

function setAttributes(element, attributes) {

    Object.entries(attributes).forEach(([key, value]) => {

        element.setAttribute(key, value);

    });

}

/* ==========================================================
   APPEND MULTIPLE
========================================================== */

function appendChildren(parent, children) {

    children.forEach(child => parent.appendChild(child));

}

/* ==========================================================
   SCROLL
========================================================== */

function scrollToSection(id) {

    document
        .querySelector(id)
        ?.scrollIntoView({

            behavior: "smooth"

        });

}

/* ==========================================================
   CLASS HELPERS
========================================================== */

function addClass(element, className) {

    element?.classList.add(className);

}

function removeClass(element, className) {

    element?.classList.remove(className);

}

function toggleClass(element, className) {

    element?.classList.toggle(className);

}

/* ==========================================================
   REMOVE CHILDREN
========================================================== */

function clearElement(element) {

    if (!element) return;

    element.innerHTML = "";

}

/* ==========================================================
   EMAIL VALIDATION
========================================================== */

function isValidEmail(email) {

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);

}

/* ==========================================================
   YEAR
========================================================== */

function currentYear() {

    return new Date().getFullYear();

}

/* ==========================================================
   IMAGE
========================================================== */

function createImage(src, alt) {

    const image =
        document.createElement("img");

    image.src = src;

    image.alt = alt;

    image.loading = "lazy";

    return image;

}

/* ==========================================================
   LINK
========================================================== */

function createLink(text, href) {

    const link =
        document.createElement("a");

    link.textContent = text;

    link.href = href;

    return link;

}

/* ==========================================================
   BUTTON
========================================================== */

function createButton(text, className) {

    const button =
        document.createElement("button");

    button.className = className;

    button.textContent = text;

    return button;

}