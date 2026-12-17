
const elaimet = document.querySelectorAll(".elaimet img");
const toistaAani = document.getElementById("toistaAani");
const palaute = document.getElementById("palaute");

let nykyinenAani = null;
let arvattuElain = null;
let edellinenElain = null;

// Äänen soittaminen
function soitaAani(polku) {
    if (nykyinenAani) {
        nykyinenAani.pause();
        nykyinenAani.currentTime = 0;
    }

    nykyinenAani = new Audio(polku);
    nykyinenAani.play();
}

// Eläimen kuvan klikkaaminen
elaimet.forEach(elain => {
    elain.addEventListener("click", () => {

        const vastaus = elain.parentElement.querySelector(".vastaus");

        if (arvattuElain) {

            if (elain === arvattuElain) {
                vastaus.textContent = "Oikein!";
                vastaus.classList.remove("vaarin");
                vastaus.classList.add("oikein");
                arvattuElain = null;
            } else {
                vastaus.textContent = "Väärin!";
                vastaus.classList.remove("oikein");
                vastaus.classList.add("vaarin");
            }

        } else {
            soitaAani(elain.dataset.aani);
        }
    });
});

// Satunnaisen äänen arpominen
toistaAani.addEventListener("click", () => {

    const arvonta = Array.from(elaimet).filter(
        elain => elain !== edellinenElain
    );

    const satunnainen = arvonta[
        Math.floor(Math.random() * arvonta.length)
    ];

    arvattuElain = satunnainen;
    edellinenElain = satunnainen;

    palaute.textContent = "Mikä eläin ääntelee?";

    soitaAani(satunnainen.dataset.aani);
});
