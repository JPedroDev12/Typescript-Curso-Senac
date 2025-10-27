import Carro from "./Carro"

const carro = new Carro('Fiat', 'Palio', 2006);
carro.exibirInformacoes();
carro.andar(150);
carro.exibirInformacoes();

import Funcionario from "./Funcionario";

const funcionario = new Funcionario("Douglas", 1500)
funcionario.exibirInformacoes();
funcionario.aumentarSalario(10);
funcionario.exibirInformacoes();