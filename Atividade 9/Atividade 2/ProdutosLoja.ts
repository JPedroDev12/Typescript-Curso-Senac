export class Produto {
    constructor(public nome: string, public preco: number) {}
    exibirInfo() {
        console.log(`Produto: ${this.nome}, Preço: ${this.preco}`);
    }
}

export class Livro extends Produto {
    constructor(nome: string, preco: number, public autor: string) {
        super(nome, preco);
    }
    exibirInfo() {
        console.log(`Livro: ${this.nome}, Autor: ${this.autor}, Preço: ${this.preco}`);
    }
}

export class Eletronico extends Produto {
    constructor(nome: string, preco: number, public garantia: number) {
        super(nome, preco);
    }
    exibirInfo() {
        console.log(`Eletrônico: ${this.nome}, Garantia: ${this.garantia} meses, Preço: ${this.preco}`);
    }
}
