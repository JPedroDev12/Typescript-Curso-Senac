export class Mensagem {
    constructor(public conteudo: string) {}
    enviar() {
        console.log("Enviando mensagem");
    }
}

export class Email extends Mensagem {
    constructor(conteudo: string, public destinatarioEmail: string) {
        super(conteudo);
    }
    enviar() {
        console.log(`Enviando email para ${this.destinatarioEmail}: ${this.conteudo}`);
    }
}

export class SMS extends Mensagem {
    constructor(conteudo: string, public numeroTelefone: string) {
        super(conteudo);
    }
    enviar() {
        console.log(`Enviando SMS para ${this.numeroTelefone}: ${this.conteudo}`);
    }
}
