export default class Carro {
    
    public marca: string;
    public modelo: string;
    public ano: number;
    public quilometragem: number;

    constructor(
        marca: string,
        modelo: string,
        ano: number,
        quilometragem: number = 0
    ) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.quilometragem = quilometragem;
    }

    public getMarca(): string {
        return this.marca;
    }

    public setMarca(marca: string): void {
        this.marca = marca;
    }

    public getModelo(): string {
        return this.modelo;
    } 

    public setModelo(modelo: string): void{
        this.modelo = modelo;
    }

    public getAno(): number {
        return this.ano;
    }

    public setAno(ano: number): void {
        if (ano >= 0){
            this.ano = ano
        }
        else{
            console.log("Ano inválido");
        }
    }

    public getQuilometragem(): number {
        return this.quilometragem;
    }

    public setQuilometragem(quilometragem: number): void {
        if (quilometragem >= 0){
            this.quilometragem = quilometragem
        }
        else{
            console.log("Quilometragem inválida");
            
        }
    }

    exibirInformacoes():void {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Ano: ${this.ano}, Quilometragem: ${this.quilometragem}`);
        
    }
    
    andar(km: number): void {
            this.quilometragem += km;

        if (km >= 0){
            console.log(`Quantidade de km: ${this.quilometragem}`);
        }
        else {
            console.log("A distância percorrida deve ser maior que 0.");
            
        }
    }
}
