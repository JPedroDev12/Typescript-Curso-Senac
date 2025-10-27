export default class Funcionario {
    private nome: string;
    private cpf: number;
    private endereco: string;
    private estadoCivil: string;
    private salario: number;
    private setor: number;

    constructor (
        nome: string,
        cpf: number,
        endereco: string,
        estadoCivil: string,
        salario: number,
        setor: number
    ) {
        this.nome = nome;
        this.cpf = cpf;
        this.endereco = endereco;
        this.estadoCivil = estadoCivil;
        this.salario = salario;
        this.setor = setor;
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


    private getSalario(): number {
        return this.salario;
    }

    private setSalario(salario: number): void {
        if (salario < 1200) {
            console.log("Salario abaixo do Salário mínimo");
        }
        else {
            this.salario = salario;
        }
    }
    
    private getSetor(): number {
        return this.setor;
    }

    private setSetor(setor: number): void {
        if (setor != 1 && setor != 2) {
            console.log("Setor inválido");
        }
        else {
            this.setor = setor
        }
    }

    public exibirFuncionarios(): void {
        console.log("=======Funcionario=======");
        console.log(`Nome: ${this.nome}`);
        console.log(`CPF: ${this.cpf}`);
        console.log(`Estado Civil: ${this.estadoCivil}`);
        console.log(`Endereço: ${this.endereco}`);
        console.log(`Salário: ${this.salario}`);
        console.log(`Setor: ${this.setor}`);
    }
}