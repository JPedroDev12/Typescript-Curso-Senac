export class Pessoa {
    constructor(public nome: string, public idade: number) {}
    apresentar() {
        console.log(`Olá, eu sou ${this.nome}, tenho ${this.idade} anos`);
    }
}

export class Professor extends Pessoa {
    constructor(nome: string, idade: number, public disciplina: string) {
        super(nome, idade);
    }
    ensinar() {
        console.log(`O professor ${this.nome} está ensinando ${this.disciplina}`);
    }
}

export class Aluno extends Pessoa {
    constructor(nome: string, idade: number, public matricula: string) {
        super(nome, idade);
    }
    estudar() {
        console.log(`O aluno ${this.nome} está estudando`);
    }
}
