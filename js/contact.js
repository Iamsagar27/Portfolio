/**
 * ==========================================================
 * Contact Form
 * ==========================================================
 */

"use strict";


/* ==========================================================
   INITIALIZE
========================================================== */

function initializeContactForm() {

    emailjs.init({
        publicKey: portfolio.emailjs.publicKey
    });

    const form = document.getElementById("contact-form");

    if (!form) return;

    form.addEventListener("submit", handleSubmit);

}

/* ==========================================================
   SUBMIT
========================================================== */

async function handleSubmit(event) {

    event.preventDefault();

    const name =
        document.getElementById("name");

    const email =
        document.getElementById("email");

    const subject =
        document.getElementById("subject");

    const message =
        document.getElementById("message");

    const status =
        document.getElementById("form-message");

    clearStatus(status);

    if (!validateForm(name, email, subject, message, status)) {

        return;

    }

    const submitButton =
        document.querySelector(
            "#contact-form button"
        );

    submitButton.disabled = true;

    submitButton.innerHTML = `

        <i class="fa-solid fa-spinner fa-spin"></i>

        Sending...

    `;

    try {

        await emailjs.send(

            portfolio.emailjs.serviceId,

            portfolio.emailjs.templateId,

            {

                from_name: name.value.trim(),

                reply_to: email.value.trim(),

                subject: subject.value.trim(),

                message: message.value.trim()

            }

        );


        showStatus(

            status,

            "success",

            "Thank you! Your message has been sent successfully. I'll get back to you as soon as possible."

        );

        formReset(
            name,
            email,
            subject,
            message
        );

    }
    catch(error){

        console.error(error);

        showStatus(

            status,

            "error",

            "Unable to send your message. Please try again later."

        );

    }
    finally{

        submitButton.disabled = false;

        submitButton.innerHTML = `

            <i class="fa-solid fa-paper-plane"></i>

            Send Message

        `;

    }

}

/* ==========================================================
   VALIDATION
========================================================== */

function validateForm(

    name,

    email,

    subject,

    message,

    status

) {

    if (

        !name.value.trim() ||

        !email.value.trim() ||

        !subject.value.trim() ||

        !message.value.trim()

    ) {

        showError(

            status,

            "Please fill in all fields."

        );

        return false;

    }

    if (

        !isValidEmail(

            email.value.trim()

        )

    ) {

        showError(

            status,

            "Please enter a valid email address."

        );

        return false;

    }

    if (

        name.value.trim().length < 2

    ) {

        showError(

            status,

            "Name should contain at least 2 characters."

        );

        return false;

    }

    if (

        message.value.trim().length < 10

    ) {

        showError(

            status,

            "Message should contain at least 10 characters."

        );

        return false;

    }

    return true;

}

/* ==========================================================
   SHOW ERROR
========================================================== */

function showError(

    element,

    text

) {

    showStatus(

        element,

        "error",

        text

    );

}

/* ==========================================================
   CLEAR STATUS
========================================================== */

function clearStatus(element){

    clearTimeout(element.hideTimer);

    element.textContent = "";

    element.className = "form-message";

}

function showStatus(element, type, text){

    element.textContent = text;

    element.className = `form-message ${type} show`;

    clearTimeout(element.hideTimer);

    element.hideTimer = setTimeout(() => {

        element.classList.remove("show");

        setTimeout(() => {

            element.textContent = "";

            element.className = "form-message";

        },300);

    },5000);

}

/* ==========================================================
   RESET
========================================================== */

function formReset(

    name,

    email,

    subject,

    message

) {

    name.value = "";

    email.value = "";

    subject.value = "";

    message.value = "";

}