import { useEffect, useState } from 'react';
import LivroForm from './components/LivroForm';
import LivroTable from './components/LivroTable';
import {
  listarLivros,
  criarLivro,
  atualizarLivro,
  deletarLivro
} from './services/livroService';

function App() {
  const [livros, setLivros] = useState([]);
  const [livroSelecionado, setLivroSelecionado] = useState(null);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    carregarLivros();
  }, []);

  async function carregarLivros() {
    try {
      const dados = await listarLivros();
      setLivros(dados);
    } catch (error) {
      setErro(error.message);
    }
  }

  async function salvarLivro(livro) {
    try {
      setErro('');

      if (livro.id) {
        await atualizarLivro(livro);
        setMensagem('Livro atualizado com sucesso!');
      } else {
        await criarLivro(livro);
        setMensagem('Livro cadastrado com sucesso!');
      }

      setLivroSelecionado(null);
      await carregarLivros();
    } catch (error) {
      setErro(error.message);
    }
  }

  async function removerLivro(id) {
    const confirmar = window.confirm('Tem certeza que deseja excluir este livro?');

    if (!confirmar) {
      return;
    }

    try {
      setErro('');
      await deletarLivro(id);
      setMensagem('Livro deletado com sucesso!');
      await carregarLivros();
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <div className="container">
      <h1>Sistema de Cadastro de Livros</h1>

      {mensagem && <p className="mensagem">{mensagem}</p>}
      {erro && <p className="erro">{erro}</p>}

      <LivroForm
        aoSalvar={salvarLivro}
        livroSelecionado={livroSelecionado}
        limparSelecao={() => setLivroSelecionado(null)}
      />

      <LivroTable
        livros={livros}
        aoEditar={setLivroSelecionado}
        aoDeletar={removerLivro}
      />
    </div>
  );
}

export default App;