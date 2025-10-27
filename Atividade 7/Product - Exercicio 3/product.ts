// Produto - Exercício 3

export default class Product {
    name: string;
    private price: number;
    private quantity: number;
  
    constructor(
        name: string,
        price: number,
        quantity: number
    ) {
      this.name = name;
      this.price = price;
      this.quantity = quantity;
    }
  
    adicionarEstoque(qtd: number): void {
      if (qtd > 0) {
        this.quantity += qtd;
      }
    }
  
    removerEstoque(qtd: number): void {
      if (qtd <= 0) {
        console.log("Quantidade inválida.");
        return;
      }
      if (qtd > this.quantity) {
        console.log("Estoque insuficiente.");
      } else {
        this.quantity -= qtd;
      }
    }
  
    exibirInformacoes(): void {
      console.log(`Name: ${this.name}`);
      console.log(`Price: R$${this.price}`);
      console.log(`Quantity: ${this.quantity}`);
    }
  }