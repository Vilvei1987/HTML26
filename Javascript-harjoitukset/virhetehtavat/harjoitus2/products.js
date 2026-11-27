async function loadProducts() {
    const loading = document.getElementById("loading");
    const virhe = document.getElementById("virhe");
    const tuotteet = document.getElementById("tuotteet");

    // Näytetään lataustila
    loading.hidden = false;
    virhe.hidden = true;
    tuotteet.innerHTML = "";

    try {
        // Haetaan tuotteet API:sta
        const response = await fetch(
            "https://dummyjson.com/products/category/smartphones"
        );

        // Tarkistetaan HTTP-vastaus
        if (!response.ok) {
            throw new Error(
                `HTTP-virhe: ${response.status}`
            );
        }

        // Muutetaan vastaus JSON-muotoon
        const data = await response.json();

        // Tarkistetaan saatu data
        if (!data || !Array.isArray(data.products)) {
            throw new Error("API palautti virheellistä dataa.");
        }

        // Renderöidään tuotteet
        data.products.forEach((tuote) => {
            const tuoteElementti = document.createElement("div");

            const nimi = document.createElement("h2");
            nimi.textContent = tuote.title;

            const hinta = document.createElement("p");
            hinta.textContent = `Hinta: ${tuote.price} €`;

            const kuvaus = document.createElement("p");
            kuvaus.textContent = tuote.description;

            tuoteElementti.append(
                nimi,
                hinta,
                kuvaus
            );

            tuotteet.appendChild(tuoteElementti);
        });

    } catch (error) {
        // Tekninen virhe konsoliin
        console.error("Tuotteiden lataaminen epäonnistui:", error);

        // Käyttäjälle ymmärrettävä ilmoitus
        virhe.textContent =
            "Tuotteiden lataaminen epäonnistui. Yritä myöhemmin uudelleen.";

        virhe.hidden = false;

    } finally {
        // Lataustila poistetaan aina
        loading.hidden = true;
    }
}
