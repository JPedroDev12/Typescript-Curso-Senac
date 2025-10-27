export class Instrumento {
    constructor(public nome: string) {}
    tocar() {
        console.log("O instrumento está tocando");
    }
}

export class Violao extends Instrumento {
    tocar() {
        console.log("O violão está dedilhando acordes");
    }
}

export class Piano extends Instrumento {
    tocar() {
        console.log("O piano está tocando melodias");
    }
}

export class Bateria extends Instrumento {
    tocar() {
        console.log("A bateria está marcando o ritmo");
    }
}
