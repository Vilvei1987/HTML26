// SAMULIN TEKEMÄ UI-JS.



// Päivittää merkkilaskurin, esim. updateCounter(42) → "42 / 200"

export function updateCounter(count) {

    const counter = document.getElementById("counter");

    counter.textContent = count + " / 200";

}

// Näyttää yleisen virheen lomakkeen yläosassa, esim. showFormError("Väärä salasana")

export function showFormError(message) {

    const formError = document.getElementById("formError");

    formError.textContent = message;

}

// Näyttää virheen kentän alla, esim. showFieldError("email", "Tarkista sähköposti")

export function showFieldError(fieldId, message) {

    const errorId = fieldId + "Error";
    const errorText = document.getElementById(errorId);

    errorText.textContent = message;

    if (fieldId !== "role") {
        const field = document.getElementById(fieldId);
        field.classList.add("invalid");
    }

}




// Tyhjentää kaikki virheet ennen uutta tarkistusta, esim. clearErrors()

export function clearErrors() {

    const errorTexts = document.querySelectorAll(".error");

    errorTexts.forEach((errorText) => {
        errorText.textContent = "";
    });

    const invalidFields = document.querySelectorAll(".invalid");

    invalidFields.forEach((field) => {
        field.classList.remove("invalid");
    });

    document.getElementById("formError").classList.remove("success");

}

// Näyttää onnistumisviestin lomakkeen yläosassa, esim. showSuccess("Kirjautuminen onnistui!")

export function showSuccess(message) {

    const formError = document.getElementById("formError");

    formError.textContent = message;
    formError.classList.add("success");

}

// Näyttää tai poistaa lataustilan, esim. setLoading(true) → "Kirjaudutaan…"

export function setLoading(isLoading) {

    const loginBtn = document.getElementById("loginBtn");

    if (isLoading) {
        loginBtn.disabled = true;
        loginBtn.classList.add("loading");
        loginBtn.textContent = "Kirjaudutaan…";
    } else {
        loginBtn.disabled = false;
        loginBtn.classList.remove("loading");
        loginBtn.textContent = "Kirjaudu";
    }

}

// Näyttää tai piilottaa salasanan, esim. togglePassword() Näytä-napin painalluksella

export function togglePassword() {

    const password = document.getElementById("password");
    const showPassword = document.getElementById("showPassword");

    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "Piilota";
    } else {
        password.type = "password";
        showPassword.textContent = "Näytä";
    }

}