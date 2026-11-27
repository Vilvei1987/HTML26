class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }

    teach() {
        return `${this.name} opettaa ainetta ${this.subject}.`;
    }

    introduce() {
        return `Olen opettaja ${this.name} ja opetan ainetta ${this.subject}.`;
    }
}
