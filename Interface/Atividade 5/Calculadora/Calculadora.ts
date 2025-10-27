interface Calculadora {
    somar(a: number, b: number): number
    subtrair(a: number, b: number): number
}

class CalculadoraSimples implements Calculadora {
    somar(a: number, b: number): number {
        return a + b;
    }

    subtrair(a: number, b: number): number {
        return a - b;
    }
}

const calc = new CalculadoraSimples();

console.log("Soma 10 + 5 =", calc.somar(10, 5));
console.log("Subtraia 10 - 5 =", calc.subtrair(10, 5));