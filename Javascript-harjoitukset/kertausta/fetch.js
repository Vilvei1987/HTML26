const nappi = document.querySelector("#lataa");
const tila = document.querySelector("#tila");
const lista = document.querySelector("#lista");

// Hae tiedot API:sta
async function loadItems() {

    // Loading-tila
    tila.textContent = "Haetaan tietoja...";
    lista.textContent = "";
    nappi.disabled = true;

    try {

        // Hae tiedot
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        // Tarkista vastauksen onnistuminen
        if (!response.ok) {
            throw new Error("Tietojen hakeminen epäonnistui");
        }

        // Muuta vastaus JSON-muotoon
        const data = await response.json();

        // Tarkista löytyikö tietoja
        if (data.length === 0) {
            tila.textContent = "Ei tietoja löytynyt.";
            return;
        }

        // Success-tila
        tila.textContent = "Tiedon haku onnistui!";

        // Näytä tiedot
        data.forEach(function(item) {

            const li = document.createElement("li");

            li.textContent = item.title;

            lista.appendChild(li);

        });

    } catch (error) {

        // Error-tila
        tila.textContent = "Virhe: " + error.message;

    } finally {

        // Palauta painike käyttöön
        nappi.disabled = false;

    }
}

// Käynnistä haku painikkeesta
nappi.addEventListener("click", loadItems);
