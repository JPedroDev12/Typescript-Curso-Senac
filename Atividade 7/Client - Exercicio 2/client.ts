// Cliente - Exercício 2

export default class Client {
    name: string;
    private email: string;
    private telephone: string;
  
    constructor(
        name: string,
        email: string,
        telephone: string
    ) {
      this.name = name;
      this.email = email;
      this.telephone = telephone;
    }
  
    atualizarEmail(newEmail: string): void {
      if (newEmail.includes("@")) {
        this.email = newEmail;
      } else {
        console.log("Invalid Email.");
      }
    }
  
    atualizarTelephone(newTelephone: string): void {
      if (/^\d+$/.test(newTelephone)) {
        this.telephone = newTelephone;
      } else {
        console.log("Invalid phone number.");
      }
    }
  
    exibirInformacoes(): void {
      console.log(`Name: ${this.name}`);
      console.log(`Email: ${this.email}`);
      console.log(`Telephone: ${this.telephone}`);
    }
  }