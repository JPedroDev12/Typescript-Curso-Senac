export default class Aluno {
    private nome: string;
    private cpf: number;
    private endereco: string;
    private estadoCivil: string;
    private turma: number;

    constructor(
        nome: string,
        cpf: number,
        endereco: string,
        estadoCivil: string,
        turma: number
    ) {
        this.nome = nome;
        this.cpf = cpf;
        this.endereco = endereco;
        this.estadoCivil = estadoCivil;
        this.turma = turma;
    }

    private getNome(): string {
        return this.nome;
    }
    
    private setNome(nome: string): void {
        this.nome = nome;
    }

    private getCPF(): number {
        return this.cpf;
    }

    private setCPF(cpf: number): void {
        if (cpf <= 0) {
            console.log("CPF inválido");
        }
        else {
            this.cpf = cpf
        }
    }

    private getEndereco(): string {
        return this.endereco;
    }

    private setEndereco(endereco: string): void {
        this.endereco = endereco
    }

    private getEstadoCivil(): string {
        return this.estadoCivil;
    }

    private setEstadoCivil(estadoCivil: string): void {
        this.estadoCivil = estadoCivil;
    }

    private getTurma(): number {
        return this.turma;
    }

    private setTurma(turma: number): void {
        if (turma != 2024/1 && turma != 2024/2) {
            console.log("Turma inválida");
        }
        else {
            this.turma = turma;
        }
    }

    public exibirAluno(): void {
        console.log("======Aluno======");
        console.log(`Nome: ${this.nome}`);
        console.log(`CPF: ${this.cpf}`);
        console.log(`Estado Civil: ${this.estadoCivil}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`Turma: ${this.turma}`);
    }
}