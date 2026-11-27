const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function requisicao(caminho, options = {}, token = null) {
  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se o backend está em execução e se VITE_API_URL está correto.');
  }

  const dados = await resposta.json().catch(() => ({ mensagem: 'Resposta inválida da API.' }));

  if (!resposta.ok) {
    const erro = new Error(dados.mensagem || 'Erro na comunicação com a API.');
    erro.status = resposta.status;
    throw erro;
  }

  return dados;
}
