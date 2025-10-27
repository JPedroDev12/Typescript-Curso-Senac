export class ContaBancaria {
    constructor(public saldo: number) {}
    depositar(valor: number) {
        this.saldo += valor;
    }
    sacar(valor: number) {
        if (valor <= this.saldo) {
            this.saldo -= valor;
        }
    }
}

export class ContaCorrente extends ContaBancaria {
    constructor(saldo: number, public limite: number) {
        super(saldo);
    }
    sacar(valor: number) {
        if (valor <= this.saldo + this.limite) {
            this.saldo -= valor;
        }
    }
}

export class ContaPoupanca extends ContaBancaria {
    constructor(saldo: number, public taxaJuros: number) {
        super(saldo);
    }
    renderJuros() {
        this.saldo += this.saldo * this.taxaJuros;
    }
}
