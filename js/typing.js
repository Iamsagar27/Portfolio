/**
 * ==========================================================
 * Typing Effect
 * ==========================================================
 */

"use strict";

/* ==========================================================
   INITIALIZE
========================================================== */

function initializeTypingEffect() {

    if (!portfolio.settings.enableTypingEffect) {

        return;

    }

    const title = document.querySelector(".hero-title");

    if (!title) return;

    const titles = portfolio.hero.titles;

    let titleIndex = 0;

    let characterIndex = 0;

    let deleting = false;

    function type() {

        const currentTitle = titles[titleIndex];

        if (!deleting) {

            characterIndex++;

            title.textContent = currentTitle.substring(0, characterIndex);

            if (characterIndex === currentTitle.length) {

                deleting = true;

                setTimeout(type, 1800);

                return;

            }

        } else {

            characterIndex--;

            title.textContent = currentTitle.substring(0, characterIndex);

            if (characterIndex === 0) {

                deleting = false;

                titleIndex = (titleIndex + 1) % titles.length;

            }

        }

        setTimeout(type, deleting ? 45 : 90);

    }

    type();

}