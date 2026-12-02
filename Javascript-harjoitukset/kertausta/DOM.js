
const button = document.querySelector("#nappula");
const list = document.querySelector("#list");

// Lisää tapahtumakuuntelija
button.addEventListener("click", function() {

    // Luo uusi listaelementti
    const li = document.createElement("li");

    // Aseta tekstisisältö
    li.textContent = "Uusi tapahtuma ";

    // Luo poistopainike
    const poistaNappi = document.createElement("button");
    poistaNappi.textContent = "Poista";
    poistaNappi.classList.add("poista");

    // Lisää painike riville
    li.appendChild(poistaNappi);

    // Lisää rivi listaan
    list.appendChild(li);
});

// Poistaminen event delegation -mallilla
list.addEventListener("click", function(event) {

    // Selvitä, klikattiinko poistopainiketta
    const poistaNappi = event.target.closest("button.poista");

    if (poistaNappi) {

        // Etsi juuri kyseisen painikkeen oma rivi
        const rivi = poistaNappi.closest("li");

        // Poista kyseinen rivi
        rivi.remove();
    }

});
