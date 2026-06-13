function LivroTable({ livros, aoEditar, aoDeletar }) {
  if (livros.length === 0) {
    return <p>Nenhum livro cadastrado.</p>;
  }

  return (
    <table className="tabela">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Preço</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {livros.map((livro) => (
          <tr key={livro.id}>
            <td>{livro.id}</td>
            <td>{livro.titulo}</td>
            <td>{livro.autor}</td>
            <td>R$ {livro.preco.toFixed(2)}</td>
            <td>
              <button onClick={() => aoEditar(livro)}>
                Editar
              </button>

              <button onClick={() => aoDeletar(livro.id)}>
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LivroTable;