export class Veiculo {
    constructor(public marca: string, public modelo: string) {}
    acelerar() {
        console.log("O veículo está acelerando");
    }
}

export class Carro extends Veiculo {
    acelerar() {
        console.log(`O carro da marca ${this.marca} acelerou`);
    }
}

export class Moto extends Veiculo {
    acelerar() {
        console.log(`A moto da marca ${this.marca} acelerou`);
    }
}
