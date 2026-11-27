const noppa = document.querySelector(".noppa");
const heittoNappi = document.querySelector(".heitto");

// Nopan heittäminen
function heitaNoppaa() {
    console.log("Noppaa heitetään!");

    const tulos = Math.floor(Math.random() * 6) + 1;

    noppa.textContent = tulos;
    console.log("Nopan tulos:", tulos);
    
}

// Napin tapahtumakuuntelija
heittoNappi.addEventListener("click", heitaNoppaa);
console.log(noppa);
console.log(heittoNappi);

