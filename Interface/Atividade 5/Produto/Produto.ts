interface Produto {
    nome: string;
    preco: number;
}

class Carrinho {
    public produtos: Produto[];

    constructor(produtos: Produto[] = []) {
        this.produtos = produtos;
    }

    calcularTotal(): number {
        return this.produtos.reduce((total, p) => total + p.preco, 0);
    }
}

const produtos: Produto[] = [
    { nome: "Maçã", preco: 5 },
    { nome: "Laranja", preco: 4 }
];

const carrinho = new Carrinho(produtos);

console.log("Total de carrinhos R$", carrinho.calcularTotal().toFixed(2));
