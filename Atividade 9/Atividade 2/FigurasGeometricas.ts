export abstract class FiguraGeometrica {
    abstract calcularArea(): number;
}

export class Quadrado extends FiguraGeometrica {
    constructor(public lado: number) { super(); }
    calcularArea(): number {
        return this.lado * this.lado;
    }
}

export class Retangulo extends FiguraGeometrica {
    constructor(public largura: number, public altura: number) { super(); }
    calcularArea(): number {
        return this.largura * this.altura;
    }
}

export class Circulo extends FiguraGeometrica {
    constructor(public raio: number) { super(); }
    calcularArea(): number {
        return Math.PI * this.raio * this.raio;
    }
}
