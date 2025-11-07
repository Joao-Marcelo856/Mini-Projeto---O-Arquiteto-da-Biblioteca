class Livro {
  // Cria um novo livro
  // titulo: título do livro (string)
  // autor: nome do autor (string)
  // anoPublicaca: ano de publicação (number)
  // disponivel: boolean indicando se o livro está disponível para empréstimo (opcional)
  constructor(titulo, autor, anoPublicaca, disponivel) {
    this.titulo = titulo;
    this.autor = autor;
    this.anoPublicaca = anoPublicaca;
    // valor inicial de disponibilidade (pode ser undefined, trate como boolean no uso)
    this.disponivel = disponivel;
  }

  // Getter que representa a ação de emprestar o livro.
  // Uso: livro.emprestar
  // Se estiver disponível, marca como indisponível e loga a ação.
  // Observação: apesar de ser um getter, ele executa efeitos colaterais (não é apenas leitura).
  get emprestar() {
    if (this.disponivel) {
      this.disponivel = false;
      console.log(`O livro "${this.titulo}" foi emprestado.`);
    } else {
      console.log(
        `O livro "${this.titulo}" não está disponível para empréstimo.`
      );
    }
  }

  // Getter que representa a ação de devolver o livro.
  // Uso: livro.devolver
  // Marca o livro como disponível e loga a ação.
  get devolver() {
    this.disponivel = true;
    console.log(`O livro "${this.titulo}" foi devolvido.`);
  }
}

module.exports = Livro;
