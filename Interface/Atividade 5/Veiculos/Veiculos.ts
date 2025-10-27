interface Veiculo {
    marca: string;
    modelo: string;
}

interface Automovel extends Veiculo {
    quantidadeDePortas: number;
}

class Carro implements Automovel {
    marca: string;
    modelo: string;
    quantidadeDePortas: number;

    constructor(
        marca: string,
        modelo: string,
        quantiadeDePortas: number
    ) {
        this.marca = marca,
        this.modelo = modelo,
        this.quantidadeDePortas = quantiadeDePortas
    }
}

const carro = new Carro("Fiat", "Fastback", 4)

console.log(`Carro da marca: ${carro.marca}, Modelo: ${carro.modelo} e com ${carro.quantidadeDePortas}`);
