const opiskelija = new Student("Ville", "JavaScript");
const opettaja = new Teacher("Matti", "Ohjelmointi");

// Opiskelijan tiedot
console.log(opiskelija.introduce());
console.log(opiskelija.study());

console.log("--------------------");

// Opettajan tiedot
console.log(opettaja.introduce());
console.log(opettaja.teach());
