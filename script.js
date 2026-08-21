/* =====================================================
   HEADER SCROLL
===================================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

const mobileMenu = document.getElementById("mobileMenu");
const nav = document.getElementById("nav");

mobileMenu.addEventListener("click", () => {

    nav.classList.toggle("active");

});


document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* =====================================================
   MODAL
===================================================== */

const modal = document.getElementById("bookingModal");

const openModalButtons = document.querySelectorAll("[data-modal-open]");
const closeModalButtons = document.querySelectorAll("[data-modal-close]");

openModalButtons.forEach(button => {

    button.addEventListener("click", () => {

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


closeModalButtons.forEach(button => {

    button.addEventListener("click", closeModal);

});


function closeModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* =====================================================
   SERVICE BUTTONS
===================================================== */

const selectedService = document.getElementById("selectedService");

document.querySelectorAll("[data-service]").forEach(button => {

    button.addEventListener("click", () => {

        const service = button.dataset.service;

        if (selectedService) {
            selectedService.value = service;
        }

        modal.classList.add("active");

        document.body.style.overflow = "hidden";

        setTimeout(() => {

            const select = modal.querySelector("select");

            if (select) {

                const options = [...select.options];

                const found = options.find(option =>
                    option.value.toLowerCase().includes(service.toLowerCase()) ||
                    service.toLowerCase().includes(option.value.toLowerCase())
                );

                if (found) {
                    select.value = found.value;
                }

            }

        }, 50);

    });

});


/* =====================================================
   PHONE MASK
===================================================== */

function phoneMask(input) {

    input.addEventListener("input", () => {

        let value = input.value.replace(/\D/g, "");

        if (value.startsWith("8")) {
            value = "7" + value.substring(1);
        }

        if (!value.startsWith("7")) {
            value = "7" + value;
        }

        value = value.substring(0, 11);

        let result = "+7";

        if (value.length > 1) {
            result += " (" + value.substring(1, 4);
        }

        if (value.length >= 4) {
            result += ") ";
        }

        if (value.length > 4) {
            result += value.substring(4, 7);
        }

        if (value.length > 7) {
            result += "-" + value.substring(7, 9);
        }

        if (value.length > 9) {
            result += "-" + value.substring(9, 11);
        }

        input.value = result;

    });

}


document.querySelectorAll('input[type="tel"]').forEach(input => {

    phoneMask(input);

});


/* =====================================================
   TOAST
===================================================== */

const toast = document.getElementById("toast");

function showToast() {

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 4500);

}


/* =====================================================
   FORMS
===================================================== */

const bookingForm = document.getElementById("bookingForm");
const modalForm = document.getElementById("modalForm");


function handleFormSubmit(form, event) {

    event.preventDefault();

    const button = form.querySelector("button[type='submit']");

    const originalText = button.innerHTML;

    button.disabled = true;

    button.innerHTML = `
        Отправляем...
        <i class="fa-solid fa-spinner fa-spin"></i>
    `;


    /*
        В ДЕМО:

        Здесь заявка пока не отправляется
        на сервер.

        После подключения backend сюда можно
        добавить fetch():

        fetch("/api/booking", {
            method: "POST",
            body: new FormData(form)
        })

        А дальше отправлять заявку:
        - в Telegram
        - на email
        - в CRM
        - в базу данных
    */


    setTimeout(() => {

        button.disabled = false;

        button.innerHTML = originalText;

        form.reset();

        if (form === modalForm) {
            closeModal();
        }

        showToast();

    }, 1000);

}


if (bookingForm) {

    bookingForm.addEventListener("submit", event => {

        handleFormSubmit(bookingForm, event);

    });

}


if (modalForm) {

    modalForm.addEventListener("submit", event => {

        handleFormSubmit(modalForm, event);

    });

}


/* =====================================================
   REVEAL ANIMATION
===================================================== */

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


document.querySelectorAll(
    ".service-card, .review-card, .advantage, .process-item, .price-row"
).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* =====================================================
   CURRENT YEAR
===================================================== */

const currentYear = document.querySelector(".footer-bottom");

if (currentYear) {

    currentYear.innerHTML = currentYear.innerHTML.replace(
        "2026",
        new Date().getFullYear()
    );

}