const ostoskori = new ShoppingCart();

// Tuotteet
const tuote1 = {
    id: 1,
    name: "Näyttö",
    price: 249.90
};

const tuote2 = {
    id: 2,
    name: "Näppäimistö",
    price: 79.90
};

const tuote3 = {
    id: 3,
    name: "Hiiri",
    price: 49.90
};

// Lisätään tuotteet ostoskoriin
ostoskori.add(tuote1);
ostoskori.add(tuote2);
ostoskori.add(tuote3);

// Tulostetaan ostoskori
console.log("Ostoskorin tuotteet:");
console.log(ostoskori.products);

// Tulostetaan kokonaishinta
console.log("Yhteensä:", ostoskori.total, "€");

// Poistetaan tuote
ostoskori.remove(2);

console.log("Tuotteen poiston jälkeen:");
console.log(ostoskori.products);
console.log("Yhteensä:", ostoskori.total, "€");

// Tyhjennetään ostoskori
ostoskori.clear();

console.log("Tyhjennetty ostoskori:");
console.log(ostoskori.products);
console.log("Yhteensä:", ostoskori.total, "€");
