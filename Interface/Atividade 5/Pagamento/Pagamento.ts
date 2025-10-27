interface Pagamento {
    processar(valor: number): void
}

class CartaoCredito implements Pagamento {
    processar(valor: number): void {
        console.log(`Pagamento de R$${valor.toFixed(2)} realizado no Cartão de Crédito.`);
    }
}

class Pix implements Pagamento {
    processar(valor: number): void {
        console.log(`Pagamento de R$${valor.toFixed(2)}`);
    }
}

function processarPagamentos(pagamentos: Pagamento[], valor: number): void {
    pagamentos.forEach(p => p.processar(valor));
}

const formasDePagamento: Pagamento[] = [
    new CartaoCredito(),
    new Pix()
];

processarPagamentos(formasDePagamento, 100);