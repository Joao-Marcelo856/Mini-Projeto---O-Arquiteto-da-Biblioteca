// Importe as classes Livro e Membro a partir dos módulos locais
const Livro = require("./livro.js");
const Membro = require("./Membro.js");

// Crie instâncias de livros (a disponibilidade não foi passada aqui)
// Se quiser marcar como disponível inicialmente, passe true como último argumento
const livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954);
const livro2 = new Livro("1984", "George Orwell", 1949);

// Crie uma instância de membro com id e nome
const membro1 = new Membro(1, "Carlos");

// Simule o fluxo
console.log("--- CENÁRIO DE EMPRÉSTIMO ---");
// Observação: pegarLivro(identificador) busca entre os livros que o membro já possui.
// Para registrar um empréstimo, utilize emprestarLivro(livro) e também marque o livro como não disponível:
// exemplo correto para realmente emprestar:
//   livro1.disponivel = true; // garantir que estava disponível
//   livro1.emprestar;         // marca indisponível (getter com efeito)
//   membro1.emprestarLivro(livro1);
membro1.pegarLivro(livro1); // nesta linha, pegarLivro vai tentar encontrar livro1 entre os emprestados (provavelmente retorna null)
membro1.exibirInfo(); // Deve mostrar os livros emprestados (se houver)
console.log("\n--- TENTANDO PEGAR O MESMO LIVRO ---");
const membro2 = new Membro(2, "Ana");
// Mesmo comentário: aqui é chamado pegarLivro — se a intenção é emprestar, use emprestarLivro + livro.emprestar
membro2.pegarLivro(livro1); // tentará buscar livro1 nos emprestados de membro2
console.log("\n--- CENÁRIO DE DEVOLUÇÃO ---");
membro1.devolverLivro(livro1); // tenta remover o livro do membro1 (comparação por referência)
membro1.exibirInfo(); // O carrinho do membro1 deve estar vazio (se a devolução teve efeito)
