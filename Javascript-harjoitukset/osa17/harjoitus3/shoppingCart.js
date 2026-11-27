class ShoppingCart {
    constructor() {
        this.products = [];
    }

    // Lisää tuotteen ostoskoriin
    add(product) {
        this.products.push(product);
    }

    // Poistaa tuotteen ID:n perusteella
    remove(id) {
        this.products = this.products.filter(
            product => product.id !== id
        );
    }

    // Laskee ostoskorin kokonaishinnan
    get total() {
        return this.products.reduce(
            (summa, product) => summa + product.price,
            0
        );
    }

    // Tyhjentää ostoskorin
    clear() {
        this.products = [];
    }
}
