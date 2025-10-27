interface Transporte {
    nome: string;
    mover(): void;
}

class Carro implements Transporte{
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    mover(): void {
        console.log(`O carro ${this.nome} está se movendo`);
    }
}

class Bicicleta implements Transporte {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    mover(): void {
        console.log(`A bicicleta ${this.nome} está pedalando`);
    }
}

const transporte: Transporte[] = [
    new Carro("Fusca"),
    new Bicicleta("Bike")
];


for (const t of transporte) {
    t.mover();
}