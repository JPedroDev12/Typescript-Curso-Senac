export default class Funcionario {
    public nome: string;
    public salario: number;

    constructor(
        nome: string,
        salario: number
    ) {
        this.nome = nome;
        this.salario = salario;
    }

    public getNome(): string {
        return this.nome;
    }
    
    public setNome(nome: string): void {
        this.nome = nome;
    }

    public getSalario(): number {
        return this.salario;
    }

    public setSalario(salario: number): void {
        if (salario <= 0) {
            console.log(`O Salario do Funcionário ${this.salario}`);
        }
    }

    exibirInformacoes(): void {
        console.log(`Nome do Funcionario: ${this.nome}, Salário do Funcionario: ${this.salario}.`);
    }

    aumentarSalario(percentual: number): void {
        if (percentual <= 0) {
            console.log("O Percentual deve ser maior que 0.");
            return;
        }
        this.salario += this.salario * (percentual / 100);
        console.log(`Salário aumentado em ${percentual}%. Novo Salário: R$${this.salario.toFixed(2)}`);
    }
}