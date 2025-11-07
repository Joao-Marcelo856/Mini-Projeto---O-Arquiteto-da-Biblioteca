class Membro {
  // Cria um novo membro da biblioteca
  // id: identificador numérico do membro
  // nome: nome do membro (string)
  // livrosEmprestados: array opcional com livros já emprestados
  constructor(id, nome, livrosEmprestados) {
    this.id = id;
    this.nome = nome;
    this.livrosEmprestados = livrosEmprestados || [];
  }

  // Retorna o array de livros que o membro tem no momento
  pegarLivrosEmprestados() {
    return this.livrosEmprestados;
  }
  
  // Adiciona um livro ao array de livros emprestados do membro
  // livro: objeto Livro esperado (contendo ao menos titulo e possivelmente id)
  // Observação: este método apenas registra o livro no membro; para marcar o livro como não disponível,
  // use também o método do objeto Livro (ex.: livro.emprestar).
  emprestarLivro(livro) {
    this.livrosEmprestados.push(livro);
    console.log(`O membro "${this.nome}" emprestou o livro "${livro.titulo}".`);
  }

  // Busca um livro já emprestado por este membro.
  // identificador pode ser:
  // - número: índice na lista de livros emprestados
  // - string: título do livro
  // - qualquer valor que corresponda à propriedade id do livro
  // Retorna o objeto livro encontrado ou null se não achar.
  pegarLivro(identificador) {
    if (identificador === undefined || identificador === null) return null;

    if (typeof identificador === 'number') {
      // busca por índice na lista
      return this.livrosEmprestados[identificador] || null;
    }

    // busca por título ou por propriedade id do livro
    return (
      this.livrosEmprestados.find(
        (l) => l.titulo === identificador || l.id === identificador
      ) || null
    );
  }

  // Exibe informações do membro e lista os títulos dos livros emprestados
  exibirInfo() {
    console.log(`Membro: ${this.nome}`);
    console.log(`Livros emprestados:`);
    this.livrosEmprestados.forEach((livro, index) => {
      console.log(` ${index + 1}. ${livro.titulo}`);
    });
  }

  // Remove um livro do array de livros emprestados do membro
  // livro: objeto Livro (a comparação é feita por referência)
  // Observação: se o livro existir, o método o remove; para marcar o livro como disponível,
  // use também o método do objeto Livro (ex.: livro.devolver).
  devolverLivro(livro) {
    const index = this.livrosEmprestados.indexOf(livro);
    if (index > -1) {
      this.livrosEmprestados.splice(index, 1);
      console.log(
        `O membro "${this.nome}" devolveu o livro "${livro.titulo}".`
      );
    } else {
      console.log(
        `O membro "${this.nome}" não possui o livro "${livro.titulo}".`
      );
    }
  }
}

module.exports = Membro;
