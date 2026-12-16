const elaimet = document.querySelectorAll(".elaimet img");

let nykyinenAani = null;

elaimet.forEach(elain => {
    elain.addEventListener("click", () => {

        // Pysäytetään edellinen ääni
        if (nykyinenAani) {
            nykyinenAani.pause();
            nykyinenAani.currentTime = 0;
        }

        // Luodaan ja soitetaan uusi ääni
        nykyinenAani = new Audio(elain.dataset.aani);
        nykyinenAani.play();
    });
});