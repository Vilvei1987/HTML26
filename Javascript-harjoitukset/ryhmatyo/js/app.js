// OLENAN APP-JS

import * as storage from './storage.js';
import * as ui from './ui.js';

const loginForm = document.getElementById("loginForm");
const btnShowPassword = document.getElementById("showPassword");
const remember = document.getElementById("rememberMe");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

function validateEmail(element) {
    if (element.validity.valueMissing ||
        element.value.trim() === "") {
        return "Sähköpostiosoite puuttuu.";
    }

    if (element.validity.typeMismatch) {
        return "Sähköpostiosoite ei ole kelvollinen.";
    }

    return "";
}

function validatePassword(element) {
    if (element.validity.valueMissing ||
        element.value.trim() === "") {
        return "Salasana puuttuu.";
    }

    if (element.validity.tooShort) {
        return `Salasanan täytyy olla vähintään ${element.minLength} merkkiä pitkä.`;
    }

    if (element.validity.tooLong) {
        return `Salasana saa olla enintään ${element.maxLength} merkkiä pitkä.`;
    }

    return "";
}

function validateAdditionalInfo(element) {
    if (element.validity.tooLong) {
        return `Lisätiedot voivat sisältää enintään ${element.maxLength} merkkiä.`;
    }

    return "";
}

function validateLoginInfo() {
    let formError = "";
    
    const errorEmail = validateEmail(email);
    const errorPassword = validatePassword(password);
    const errorAdditionalInfo = validateAdditionalInfo(message);

    if (errorEmail) {
        ui.showFieldError("email", errorEmail);
        formError += errorEmail + "\n";
    }

    if (errorPassword) {
        ui.showFieldError("password", errorPassword);
        formError += errorPassword + "\n";
    }

    if (errorAdditionalInfo) {
        ui.showFieldError("message", errorAdditionalInfo);
        formError += errorAdditionalInfo;
    }

    if (formError) {
        ui.showFormError(formError);
        return false;
    } else {
        return true;
    }
}

async function login() {
    ui.setLoading(true);

    try {
        const result = validateLoginInfo();

        if (!result) {
            return {
                success: false,
                user: null
            };
        }

        const user = await storage.tarkistaKayttaja(email.value, password.value);

        if (!user) {
            return {
                success: false,
                message: "Virheellinen käyttäjätunnus tai salasana.",
                user: null
            };
        }

        storage.tallennaMuistettuKayttaja(
            email.value,
            remember.checked
        );

        return {
            success: true,
            message: "Kirjautuminen onnistui!",
            user
        };

    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "Tapahtui odottamaton virhe. Yritä uudelleen.",
            user: null
        };
    } finally {
        ui.setLoading(false);
    }
}

function init() {
    // Samulin korjaus: koodi ajetaan vain kirjautumissivulla. Muilla sivuilla ei ole
    // salasanakenttää eikä Näytä-nappia, joten kuuntelijat kaatuisivat siellä.
    if (!password) {
        return;
    }

    btnShowPassword.addEventListener("click", event => ui.togglePassword());

    message.addEventListener("input", event => {
        ui.updateCounter(event.target.value.length);
    });

    // Samulin korjaus: lisätty async, jotta await toimii

    loginForm.addEventListener("submit", async event => {
        event.preventDefault();

        // Samulin korjaus: tyhjennetään vanhat virheet ennen uutta tarkistusta
        ui.clearErrors();

        const result = await login();

        if (result.success) {
            // Samulin korjaus: näytetään onnistumisviesti
            ui.showSuccess(result.message);
        } else if (result.message) {
            // Samulin korjaus: näytetään login()-funktion viesti (ennen näytettiin textarea-elementti).
            // Ehto estää tyhjää viestiä pyyhkimästä kenttien virheitä, kun tarkistus epäonnistui.
            
            ui.showFormError(result.message);
        }
    });

    const rememberedUser = storage.haeMuistettuKayttaja();

    if (rememberedUser) {
        email.value = rememberedUser;

        // Samulin korjaus: rasti pysyy valittuna, ettei muistettu tunnus poistu seuraavalla kirjautumisella
        remember.checked = true;
    }
}

init();