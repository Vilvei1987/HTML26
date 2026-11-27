class Student {
    constructor(name, points) {
        this.name = name;
        this.points = points;
        this.active = true;
    }

    // Lisää opiskelijan pisteitä
    addPoints(amount) {
        this.points += amount;
    }

    // Palauttaa tervehdyksen
    greet() {
        return `Hei! Olen ${this.name}.`;
    }

    // Palauttaa arvosanan pisteiden perusteella
    get grade() {
        if (this.points >= 50) {
            return "Hyväksytty";
        } else {
            return "Hylätty";
        }
    }
}
