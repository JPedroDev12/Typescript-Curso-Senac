import Aluno from "./senac/Aluno";
import Funcionario from "./senac/Funcionario";
import Professor from "./senac/Professor";


const aluno1 = new Aluno("João", 1209312312, "Rua tal", "Namorando", 2024/2);
const funcionario1 = new Funcionario("Carlos", 1021931212, "Rua Maneira", "Solteiro", 1300, 2)
const professor1 = new Professor("Roberto", 201021031, "Rua dos Bobos", "Casado", 2400, "Assitente de TI")

aluno1.exibirAluno();
funcionario1.exibirFuncionarios();
professor1.exibirProfessor();
