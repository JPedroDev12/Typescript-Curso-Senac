export class Transporte {
    constructor(public capacidade: number) {}
    viagem() {
        console.log("O transporte está viajando");
    }
}

export class Onibus extends Transporte {
    viagem() {
        console.log(`O ônibus leva até ${this.capacidade} passageiros pela estrada`);
    }
}

export class Aviao extends Transporte {
    viagem() {
        console.log(`O avião leva até ${this.capacidade} passageiros pelo ar`);
    }
}
