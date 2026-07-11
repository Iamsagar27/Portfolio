/**
 * ==========================================================
 * Portfolio Animations
 * ==========================================================
 */

"use strict";

/* ==========================================================
   INITIALIZE ANIMATIONS
========================================================== */

function initializeAnimations() {

    if (!portfolio.settings.enableRevealAnimation) {

        return;

    }

    initializeRevealAnimations();

    initializeCounterAnimation();

    //initializeFloatingAnimation();

}

/* ==========================================================
   REVEAL ANIMATION
========================================================== */

function initializeRevealAnimations() {

    const elements = document.querySelectorAll(

        ".reveal"

    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            });

        },

        {

            threshold: 0.15,

            rootMargin: "0px 0px -50px 0px"

        }

    );

    elements.forEach((element, index) => {

        element.style.transitionDelay =

            `${index * 100}ms`;

        observer.observe(element);

    });

}

/* ==========================================================
   FLOATING PROFILE
========================================================== */

function initializeFloatingAnimation() {

    const profile = document.querySelector(

        ".profile-wrapper"

    );

    if (!profile) return;

    let start = null;

    function animate(timestamp) {

        if (!start) start = timestamp;

        const progress =

            (timestamp - start) / 1000;

        const translate =

            Math.sin(progress * 2) * 10;

        profile.style.transform =

            `translateY(${translate}px)`;

        requestAnimationFrame(animate);

    }

    requestAnimationFrame(animate);

}

/* ==========================================================
   HERO COUNTER
========================================================== */

function initializeCounterAnimation() {

    const numbers = document.querySelectorAll(

        ".stat-number"

    );

    if (!numbers.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                animateCounter(

                    entry.target

                );

                observer.unobserve(

                    entry.target

                );

            });

        },

        {

            threshold: 0.5

        }

    );

    numbers.forEach(number =>

        observer.observe(number)

    );

}

/* ==========================================================
   COUNTER
========================================================== */

function animateCounter(element) {

    const text =

        element.textContent;

    const value =

        parseInt(text);

    if (isNaN(value)) return;

    let current = 0;

    const increment =

        Math.ceil(value / 40);

    const timer = setInterval(() => {

        current += increment;

        if (current >= value) {

            current = value;

            clearInterval(timer);

        }

        element.textContent =

            current +

            (text.includes("+") ? "+" : "");

    }, 40);

}

/* ==========================================================
   OPTIONAL PARALLAX
========================================================== */

window.addEventListener("scroll", () => {

    if (!portfolio.settings.enableParticles)

        return;

    const profile = document.querySelector(

        ".profile-wrapper"

    );

    if (!profile) return;

    profile.style.transform =

        `translateY(${window.scrollY * 0.08}px)`;

});