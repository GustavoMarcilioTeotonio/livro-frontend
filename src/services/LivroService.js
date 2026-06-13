const API_URL = 'http://localhost:8080/api/livros';

export async function listarLivros() {
  const resposta = await fetch(API_URL);

  if (!resposta.ok) {
    throw new Error('Erro ao listar livros');
  }

  return await resposta.json();
}

export async function criarLivro(livro) {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(livro)
  });

  if (!resposta.ok) {
    throw new Error('Erro ao criar livro');
  }

  return await resposta.json();
}

export async function atualizarLivro(livro) {
  const resposta = await fetch(API_URL, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(livro)
  });

  if (!resposta.ok) {
    throw new Error('Erro ao atualizar livro');
  }

  return await resposta.json();
}

export async function deletarLivro(id) {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!resposta.ok) {
    throw new Error('Erro ao deletar livro');
  }
}