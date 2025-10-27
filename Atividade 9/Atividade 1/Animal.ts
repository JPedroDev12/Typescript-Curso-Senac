export default class Animal {
  public nome: string;
  public idade: number;

  constructor(nome: string, idade: number) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar(): void {
    console.log(`Animal com o nome ${this.nome} e com ${this.idade} anos de idade.`);
  }
}
