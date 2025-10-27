import { Funcionario, Gerente, Estagiario } from "./Funcionario";
import { Carro, Moto } from "./Veiculo";
import { ContaCorrente, ContaPoupanca } from "./ContaBancaria";
import { Violao, Piano, Bateria } from "./Instrumento";
import { Livro, Eletronico } from "./Produto";
import { Quadrado, Retangulo, Circulo } from "./FiguraGeometrica";
import { Professor, Aluno } from "./Pessoa";
import { Onibus, Aviao } from "./Transporte";
import { Email, SMS } from "./Mensagem";

const gerente = new Gerente("Carlos", 5000, 2000);
const estagiario = new Estagiario("Ana", 1200, 80);
gerente.exibirSalario();
console.log("Bolsa do estagiário:", estagiario.calcularBolsa());

const carro = new Carro("Toyota", "Corolla");
const moto = new Moto("Honda", "CB500");
carro.acelerar();
moto.acelerar();

const cc = new ContaCorrente(1000, 500);
cc.sacar(1200);
console.log("Saldo CC:", cc.saldo);
const cp = new ContaPoupanca(2000, 0.05);
cp.renderJuros();
console.log("Saldo CP:", cp.saldo);

const instrumentos = [new Violao("Violão"), new Piano("Piano"), new Bateria("Bateria")];
instrumentos.forEach(i => i.tocar());

const livro = new Livro("O Senhor dos Anéis", 80, "J.R.R. Tolkien");
livro.exibirInfo();
const celular = new Eletronico("Smartphone", 2000, 2);
celular.exibirInfo();

const quadrado = new Quadrado(5);
console.log("Área quadrado:", quadrado.calcularArea());
const retangulo = new Retangulo(4, 6);
console.log("Área retângulo:", retangulo.calcularArea());
const circulo = new Circulo(3);
console.log("Área círculo:", circulo.calcularArea());

const prof = new Professor("João", 40, "Matemática");
prof.ensinar();
const aluno = new Aluno("Pedro", 20, "2023001");
aluno.estudar();

const onibus = new Onibus(50);
onibus.viagem();
const aviao = new Aviao(180);
aviao.viagem();

const email = new Email("Reunião às 10h", "teste@email.com");
email.enviar();
const sms = new SMS("Promoção imperdível!", "11999999999");
sms.enviar();
