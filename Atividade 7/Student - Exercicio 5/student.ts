// Estudante - Exercício 5

export default class Student {
    name: string;
    age: number;
    private registration: string;
    private notes: number[];
  
    constructor(
        name: string,
        age: number,
        registration: string
    ) {
      this.name = name;
      this.age = age;
      this.registration = registration;
      this.notes = [];
    }
  
    adicionarNota(nota: number): void {
      if (nota >= 0 && nota <= 10) {
        this.notes.push(nota);
      } else {
        console.log("Nota inválida. Deve estar entre 0 e 10.");
      }
    }
  
    calcularMedia(): number {
      const total = this.notes.reduce((acc, note) => acc + note, 0);
      return this.notes.length > 0 ? total / this.notes.length : 0;
    }
  
    exibirInformacoes(): void {
      console.log(`Name: ${this.name}`);
      console.log(`Age: ${this.age}`);
      console.log(`Registration: ${this.registration}`);
    }
  }