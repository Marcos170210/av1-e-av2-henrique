import { useState } from 'react';
import { requisicao } from '../services/api';
import MensagemRetorno from './MensagemRetorno';

function AuthTela({ aoAutenticar }) {
  const [modo, setModo] = useState('login');
  const [formulario, setFormulario] = useState({ nome: '', email: '', senha: '', confirmarSenha: '' });
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(false);

  function atualizar(evento) {
    setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setMensagem(null);

    if (modo === 'cadastro' && formulario.senha !== formulario.confirmarSenha) {
      setMensagem({ tipo: 'erro', texto: 'As senhas não conferem.' });
      return;
    }

    setCarregando(true);
    try {
      if (modo === 'cadastro') {
        await requisicao('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ nome: formulario.nome, email: formulario.email, senha: formulario.senha }),
        });
        setModo('login');
        setFormulario({ nome: '', email: formulario.email, senha: '', confirmarSenha: '' });
        setMensagem({ tipo: 'sucesso', texto: 'Cadastro realizado com sucesso. Faça login.' });
      } else {
        const dados = await requisicao('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email: formulario.email, senha: formulario.senha }),
        });
        aoAutenticar(dados.token, dados.usuario);
      }
    } catch (erro) {
      setMensagem({ tipo: 'erro', texto: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  function trocarModo() {
    setModo(modo === 'login' ? 'cadastro' : 'login');
    setMensagem(null);
  }

  return (
    <main className="auth-pagina">
      <section className="painel-marca">
        <div className="logo-iot">N</div>
        <p className="eyebrow">SISTEMA DE MONITORAMENTO</p>
        <h1>Nexus IoT</h1>
        <p>Controle seus dispositivos em tempo real, com segurança e simplicidade.</p>
      </section>

      <section className="painel-auth">
        <form className="cartao-auth" onSubmit={enviar}>
          <p className="eyebrow">{modo === 'login' ? 'BEM-VINDO DE VOLTA' : 'NOVA CONTA'}</p>
          <h2>{modo === 'login' ? 'Acesse sua conta' : 'Crie sua conta'}</h2>
          <MensagemRetorno mensagem={mensagem} />

          {modo === 'cadastro' && (
            <label>Nome
              <input name="nome" value={formulario.nome} onChange={atualizar} placeholder="Seu nome" required />
            </label>
          )}
          <label>E-mail
            <input name="email" type="email" value={formulario.email} onChange={atualizar} placeholder="nome@email.com" required />
          </label>
          <label>Senha
            <input name="senha" type="password" value={formulario.senha} onChange={atualizar} placeholder="••••••••" required />
          </label>
          {modo === 'cadastro' && (
            <label>Confirmar senha
              <input name="confirmarSenha" type="password" value={formulario.confirmarSenha} onChange={atualizar} placeholder="Repita a senha" required />
            </label>
          )}

          <button className="botao-principal" type="submit" disabled={carregando}>
            {carregando ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
          <button className="botao-link" type="button" onClick={trocarModo}>
            {modo === 'login' ? 'Criar uma conta' : 'Já tenho uma conta'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default AuthTela;
