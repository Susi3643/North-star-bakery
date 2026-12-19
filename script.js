document.addEventListener("DOMContentLoaded", function () {
    setupFavorites();
    setupFormValidation();
});

function setupFavorites() {
    const select = document.getElementById("favorite-product");
    const message = document.getElementById("favorite-message");

    if (!select || !message) return;

    const products = Array.from(select.options)
        .map(option => option.value)
        .filter(Boolean);

    function showFavorite() {
        message.textContent = select.value
            ? "Your favorite product is: " + select.value
            : "Choose your favorite bakery product.";
    }

    const saved = localStorage.getItem("favoriteProduct");

    if (products.includes(saved)) {
        select.value = saved;
    }

    showFavorite();

    select.addEventListener("change", function () {
        localStorage.setItem("favoriteProduct", select.value);
        showFavorite();
    });
}

function setupFormValidation() {
    const form = document.querySelector("form");

    if (!form) return;

    const rules = [
        {
            field: form.querySelector("#name"),
            valid: value => value.trim().length >= 2,
            message: "Please enter your full name."
        },
        {
            field: form.querySelector('input[type="email"]'),
            valid: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
            message: "Please enter a valid email address."
        }
    ].filter(rule => rule.field);

    if (rules.length !== 2) return;

    form.noValidate = true;

    function validateField(rule) {
        let error = document.getElementById(rule.field.id + "-error");

        if (!error) {
            error = document.createElement("p");
            error.id = rule.field.id + "-error";
            error.style.color = "#B22222";
            error.setAttribute("aria-live", "polite");
            rule.field.after(error);
        }

        const valid = rule.valid(rule.field.value);
        error.textContent = valid ? "" : rule.message;
        rule.field.setAttribute("aria-invalid", String(!valid));

        return valid;
    }

    form.addEventListener("submit", function (event) {
        const results = rules.map(validateField);

        if (results.includes(false) || !form.checkValidity()) {
            event.preventDefault();
            form.reportValidity();
        }
    });

    rules.forEach(rule => {
        rule.field.addEventListener("input", function () {
            validateField(rule);
        });
    });
}
