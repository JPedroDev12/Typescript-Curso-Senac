//Carro - Exercício 1

export default class Car {
    name: string;
    brand: string;
    model: string;
    year: number;
    Km: number;
  
    constructor(
        name: string,
        brand: string,
        model: string,
        year: number,
        Km: number
    ) {
      this.name = name;
      this.brand = brand;
      this.model = model;
      this.year = year;
      this.Km = Km;
    }
  
    exibirInformacoes(): void {
      console.log(`Name: ${this.name}`);
      console.log(`Brand: ${this.brand}`);
      console.log(`Model: ${this.model}`);
      console.log(`Year: ${this.year}`);
      console.log(`Km: ${this.Km} km`);
    }
  
    andar(Km: number): void {
      this.Km += Km;
      console.log(`O carro andou ${Km} km.`);
    }
  }