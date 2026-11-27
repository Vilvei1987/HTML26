// Luodaan kolme opiskelijaa
const opiskelija1 = new Student("Matti", 75);
const opiskelija2 = new Student("Liisa", 35);
const opiskelija3 = new Student("Ville", 45);

// Tulostetaan opiskelijoiden tiedot
console.log(opiskelija1.greet());
console.log("Pisteet:", opiskelija1.points);
console.log("Tulos:", opiskelija1.grade);

console.log("--------------------");

console.log(opiskelija2.greet());
console.log("Pisteet:", opiskelija2.points);
console.log("Tulos:", opiskelija2.grade);

console.log("--------------------");

console.log(opiskelija3.greet());
console.log("Pisteet:", opiskelija3.points);
console.log("Tulos:", opiskelija3.grade);

// Lisätään Villen pisteitä
opiskelija3.addPoints(10);

console.log("--------------------");
console.log("Villen uudet pisteet:", opiskelija3.points);
console.log("Uusi tulos:", opiskelija3.grade);
