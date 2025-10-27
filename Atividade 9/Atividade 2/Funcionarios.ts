export class Funcionario {
    constructor(public nome: string, public salario: number) {}
    exibirSalario(): number {
        return this.salario;
    }
}

export class Gerente extends Funcionario {
    constructor(nome: string, salario: number, public bonus: number) {
        super(nome, salario);
    }
    exibirSalario(): number {
        return this.salario + this.bonus;
    }
}

export class Estagiario extends Funcionario {
    constructor(nome: string, salario: number, public horasTrabalho: number) {
        super(nome, salario);
    }
    calcularBolsa(): number {
        return (this.salario / 160) * this.horasTrabalho;
    }
}
