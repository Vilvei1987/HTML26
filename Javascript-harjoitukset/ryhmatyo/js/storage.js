
// VILLEN TEKEMÄ STORAGE-JS



// localStorage-muistiin tallennettavien tietojen nimet
const KAYTTAJAT_KEY = "rekisteroidytKayttajat";
const MUISTA_KEY = "muistettuKayttaja";


// Hakee kaikki rekisteröityneet käyttäjät
function haeKayttajat() {
    try {
        // Muuttaa tallennetun JSON-tekstin JavaScript-taulukoksi
        return JSON.parse(
            localStorage.getItem(KAYTTAJAT_KEY) || "[]"
        );
    } catch {
        // Jos tietojen lukeminen epäonnistuu, palautetaan tyhjä taulukko
        return [];
    }
}


// Muodostaa salasanasta tiivisteen
async function muodostaSalasanaTiiviste(salasana, satunnainenLisa) {
    // Yhdistää satunnaisen lisän ja salasanan
    const data = new TextEncoder().encode(satunnainenLisa + salasana);

    // Muodostaa SHA-256-tiivisteen
    const tulos = await crypto.subtle.digest("SHA-256", data);

    // Muuttaa tiivisteen luettavaan heksadesimaalimuotoon
    return Array.from(new Uint8Array(tulos))
        .map(tavu => tavu.toString(16).padStart(2, "0"))
        .join("");
}


// Tallentaa uuden käyttäjän rekisteröitymisen
async function tallennaKayttaja(tiedot) {
    const kayttajat = haeKayttajat();

    // Muuttaa sähköpostin ja käyttäjätunnuksen pieniksi kirjaimiksi
    const email = tiedot.email.trim().toLowerCase();
    const kayttajatunnus = tiedot.kayttajatunnus.trim().toLowerCase();

    // Tarkistaa, onko sähköposti tai käyttäjätunnus jo käytössä
    const loytyy = kayttajat.some(kayttaja =>
        kayttaja.email === email ||
        kayttaja.kayttajatunnus === kayttajatunnus
    );

    if (loytyy) {
        return {
            onnistui: false,
            viesti: "Sähköposti tai käyttäjätunnus on jo käytössä."
        };
    }

    // Luo käyttäjälle yksilöllisen satunnaisen lisän salasanalle
    const satunnainenLisa = crypto.randomUUID();

    // Muodostaa salasanasta tiivisteen
    const salasanaTiiviste = await muodostaSalasanaTiiviste(
        tiedot.salasana,
        satunnainenLisa
    );

    // Muodostaa uuden käyttäjän tiedot
    const uusiKayttaja = {
        nimi: tiedot.nimi,
        email: email,
        kayttajatunnus: kayttajatunnus,
        syntymapaiva: tiedot.syntymapaiva,
        rooli: tiedot.rooli || "opiskelija",
        satunnainenLisa: satunnainenLisa,
        salasanaTiiviste: salasanaTiiviste
    };

    // Lisää uuden käyttäjän muiden käyttäjien joukkoon
    kayttajat.push(uusiKayttaja);

    // Tallentaa kaikki käyttäjät localStorage-muistiin
    localStorage.setItem(
        KAYTTAJAT_KEY,
        JSON.stringify(kayttajat)
    );

    return {
        onnistui: true,
        viesti: "Rekisteröityminen onnistui!"
    };
}


// Tarkistaa käyttäjän kirjautumistiedot
async function tarkistaKayttaja(tunnus, salasana) {
    const kayttajat = haeKayttajat();

    // Muuttaa annetun tunnuksen pieniksi kirjaimiksi
    const haettuTunnus = tunnus.trim().toLowerCase();

    // Etsii käyttäjän sähköpostin tai käyttäjätunnuksen perusteella
    const kayttaja = kayttajat.find(k =>
        k.email === haettuTunnus ||
        k.kayttajatunnus === haettuTunnus
    );

    // Jos käyttäjää ei löydy, kirjautuminen epäonnistuu
    if (!kayttaja) {
        return null;
    }

    // Muodostaa annetusta salasanasta tiivisteen käyttäjän omalla lisällä
    const salasanaTiiviste = await muodostaSalasanaTiiviste(
        salasana,
        kayttaja.satunnainenLisa
    );

    // Vertaa muodostettua tiivistettä tallennettuun tiivisteeseen
    if (salasanaTiiviste !== kayttaja.salasanaTiiviste) {
        return null;
    }

    // Palauttaa käyttäjän tiedot ilman salasanaan liittyviä tietoja
    return {
        nimi: kayttaja.nimi,
        email: kayttaja.email,
        kayttajatunnus: kayttaja.kayttajatunnus,
        rooli: kayttaja.rooli
    };
}


// Tallentaa kirjautumistunnuksen Muista minut -toiminnolla
function tallennaMuistettuKayttaja(tunnus, muista) {
    if (muista) {
        // Tallentaa käyttäjätunnuksen selaimeen
        localStorage.setItem(MUISTA_KEY, tunnus);
    } else {
        // Poistaa tallennetun tunnuksen, jos muistamista ei haluta
        localStorage.removeItem(MUISTA_KEY);
    }
}


// Hakee aiemmin tallennetun kirjautumistunnuksen
function haeMuistettuKayttaja() {
    return localStorage.getItem(MUISTA_KEY) || "";
}


// Poistaa tallennetun kirjautumistunnuksen
function poistaMuistettuKayttaja() {
    localStorage.removeItem(MUISTA_KEY);
}


// Vie funktiot muiden JavaScript-tiedostojen käyttöön
export {
    haeKayttajat,
    tallennaKayttaja,
    tarkistaKayttaja,
    tallennaMuistettuKayttaja,
    haeMuistettuKayttaja,
    poistaMuistettuKayttaja
};