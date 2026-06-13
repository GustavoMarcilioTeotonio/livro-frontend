import { useState, useEffect } from 'react';

function LivroForm({ aoSalvar, livroSelecionado, limparSelecao }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [preco, setPreco] = useState('');

  useEffect(() => {
    if (livroSelecionado) {
      setTitulo(livroSelecionado.titulo);
      setAutor(livroSelecionado.autor);
      setPreco(livroSelecionado.preco);
    }
  }, [livroSelecionado]);

  function limparFormulario() {
    setTitulo('');
    setAutor('');
    setPreco('');
    limparSelecao();
  }

  function enviarFormulario(event) {
    event.preventDefault();

    const livro = {
      id: livroSelecionado ? livroSelecionado.id : null,
      titulo,
      autor,
      preco: Number(preco)
    };

    aoSalvar(livro);
    limparFormulario();
  }

  return (
    <form onSubmit={enviarFormulario} className="formulario">
      <h2>{livroSelecionado ? 'Editar Livro' : 'Cadastrar Livro'}</h2>

      <input
        type="text"
        placeholder="Título do livro"
        value={titulo}
        onChange={(event) => setTitulo(event.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Autor do livro"
        value={autor}
        onChange={(event) => setAutor(event.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(event) => setPreco(event.target.value)}
        required
        min="0"
        step="0.01"
      />

      <div className="botoes">
        <button type="submit">
          {livroSelecionado ? 'Atualizar' : 'Cadastrar'}
        </button>

        {livroSelecionado && (
          <button type="button" onClick={limparFormulario}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default LivroForm;