class Student extends Person {
    constructor(name, course) {
        super(name);
        this.course = course;
    }

    study() {
        return `${this.name} opiskelee ${this.course}.`;
    }

    introduce() {
        return `Olen opiskelija ${this.name} ja opiskelen ${this.course}.`;
    }
}
