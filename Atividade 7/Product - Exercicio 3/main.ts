import Product from "./product"

const product = new Product("Tênis Nike", 10000, 2500)
product.exibirInformacoes();
product.adicionarEstoque(100);
product.exibirInformacoes();
product.removerEstoque(2000);
product.exibirInformacoes();