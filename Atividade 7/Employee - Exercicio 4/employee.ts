// Funcionário - Exercício 4

export default class Employee {
    name: string;
    salary: number;
  
    constructor(
        name: string,
        salary: number
    ) {
      this.name = name;
      this.salary = salary;
    }
  
    exibirInformacoes(): void {
      console.log(`Name: ${this.name}`);
      console.log(`Salário: R$${this.salary}`);
    }
  
    aumentarSalario(percentual: number): void {
      this.salary += (this.salary * percentual) / 100;
    }
  }