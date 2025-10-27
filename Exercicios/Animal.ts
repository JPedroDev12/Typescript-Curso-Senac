export default class Animal {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    fala(): void {
        console.log("Som expecífico do animal");
    }
}