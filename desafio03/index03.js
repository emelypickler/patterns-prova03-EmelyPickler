class LivroEmprestado {
    constructor(titulo, diasAtraso, multaPorDia) {
      this.titulo = titulo;
      this.diasAtraso = diasAtraso;
      this.multaPorDia = multaPorDia;
    }
  
    calcularMulta() {
      if (this.diasAtraso <= 0) return 0;
      return this.diasAtraso * this.multaPorDia;
    }
  }
  
  class Biblioteca {
    constructor(emprestimos) {
      this.emprestimos = emprestimos;
    }
  
    calcularMultaTotal() {
      return this.emprestimos.reduce((total, livro) => {
        return total + livro.calcularMulta(); 
      }, 0);
    }
  }
  
  const biblioteca = new Biblioteca([
    new LivroEmprestado("It: a coisa", 3, 2),
    new LivroEmprestado("Jogos Vorazes", 0, 2),
    new LivroEmprestado("Harry Potter", 5, 1.5)
  ]);
  
  console.log("Multa total:", biblioteca.calcularMultaTotal());
  