import Student from "./student"

const student = new Student("Arthur Gomes", 17, "20399134")
student.adicionarNota(7.5);
student.adicionarNota(9.2);
student.adicionarNota(3.6);
console.log(`Média: ${student.calcularMedia()}`);