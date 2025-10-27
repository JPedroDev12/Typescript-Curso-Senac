import PromptSync from "prompt-sync";

const teclado = PromptSync();

interface Usuario {
    nome: string;
    email: string;
}

interface UsuarioComSenha extends Usuario {
    senha: string;
}

function autenticar(usuario: UsuarioComSenha): void {
    try{
        if(!usuario || !usuario.email || !usuario.nome)
            throw new Error("Todos os campos são obrigatórios!");

    if (usuario.senha.length < 8) {
        throw new Error("A senha deve ter no mínimo 8 caracteres.")
    }

    console.log(`Usuario ${usuario.nome} autenticado com sucesso!`);
} catch (erro) {
    if(erro instanceof Error) {
        console.log(`Erro de autenticação: ${erro.message}`);
        }        
    }
}


const nome = teclado("Digite seu nome e usuario: ");
const email = teclado("Digite seu email: ");
const senha = teclado("Digite sua senha: ");

const usuario: UsuarioComSenha = {nome, email, senha}