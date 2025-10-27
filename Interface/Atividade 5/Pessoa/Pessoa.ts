interface Pessoa {
    nome: string;
    idade: number;
    pessoa(): void;
}

class Aluno implements Pessoa {
    nome: string;
    idade: number;

    constructor(
        nome: string,
        idade: number
    ) {
        this.nome = nome;
        this.idade = idade;
    }

    pessoa(): void {
        console.log(`O aluno ${this.nome} tem ${this.idade} anos de idade.`);
    }
}

const aluno = new Aluno("João", 16);
aluno.pessoa()