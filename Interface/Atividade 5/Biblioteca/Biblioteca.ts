interface ItemBiblioteca {
    titulo: string,
    ano: number,
    exibirInfo(): void
}

class Livro implements ItemBiblioteca {
    titulo: string;
    ano: number;
    autor: string;

    constructor(
        titulo: string,
        ano: number,
        autor: string
    ) {
        this.titulo = titulo;
        this.ano = ano;
        this.autor = autor;
    }

    exibirInfo(): void {
        console.log(`Livro "${this.titulo}" (${this.ano}), Autor: ${this.autor}`);
        }
    }

    class Revista implements ItemBiblioteca {
        titulo: string;
        ano: number;
        edicao: number;

        constructor(
            titulo: string,
            ano: number,
            edicao: number
        ) {
            this.titulo = titulo;
            this.ano = ano;
            this.edicao = edicao;
        }

        exibirInfo(): void {
            console.log(`Revista: "${this.titulo}," (${this.ano}), Edição:${this.edicao}`);
            
        }
    }

    const biblioteca: ItemBiblioteca[] = [
        new Livro("A Lâmina da Assassina", 2015, "Sarah J. Maas"),
        new Revista("Vogue", 2025, 57)
    ];

    for (const item of biblioteca) {
        item.exibirInfo();
    }