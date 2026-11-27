import { useEffect, useState } from 'react';
import { requisicao } from '../services/api';
import FormularioDispositivo from './FormularioDispositivo';
import ListaDispositivos from './ListaDispositivos';
import MensagemRetorno from './MensagemRetorno';

function Dashboard({ usuario, token, aoLogout }) {
  const [dispositivos, setDispositivos] = useState([]);
  const [dispositivoEditando, setDispositivoEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [carregandoLista, setCarregandoLista] = useState(true);

  async function carregar() {
    setCarregandoLista(true);
    try {
      const dados = await requisicao('/dispositivos', {}, token);
      setDispositivos(dados);
    } catch (erro) {
      if (erro.status === 401) {
        setMensagem({ tipo: 'erro', texto: 'Sua sessão expirou. Entre novamente.' });
        aoLogout();
      } else {
        setMensagem({ tipo: 'erro', texto: erro.message });
      }
    } finally {
      setCarregandoLista(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function novo() {
    setDispositivoEditando(null);
    setMostrarFormulario(true);
    setMensagem(null);
  }

  function editar(dispositivo) {
    setDispositivoEditando(dispositivo);
    setMostrarFormulario(true);
    setMensagem(null);
  }

  async function salvar(dados) {
    setCarregando(true);
    setMensagem(null);
    try {
      if (dispositivoEditando) {
        await requisicao(`/dispositivos/${dispositivoEditando.id}`, {
          method: 'PUT',
          body: JSON.stringify(dados),
        }, token);
        setMensagem({ tipo: 'sucesso', texto: 'Dispositivo atualizado com sucesso.' });
      } else {
        await requisicao('/dispositivos', {
          method: 'POST',
          body: JSON.stringify(dados),
        }, token);
        setMensagem({ tipo: 'sucesso', texto: 'Dispositivo cadastrado com sucesso.' });
      }
      setMostrarFormulario(false);
      setDispositivoEditando(null);
      await carregar();
    } catch (erro) {
      setMensagem({ tipo: 'erro', texto: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  async function excluir(id) {
    if (!window.confirm('Deseja excluir este dispositivo?')) return;

    try {
      await requisicao(`/dispositivos/${id}`, { method: 'DELETE' }, token);
      setMensagem({ tipo: 'sucesso', texto: 'Dispositivo excluído com sucesso.' });
      await carregar();
    } catch (erro) {
      setMensagem({ tipo: 'erro', texto: erro.message });
    }
  }

  return (
    <main className="dashboard">
      <header className="cabecalho">
        <div className="marca-app"><div className="logo-iot pequeno">N</div><strong>Nexus IoT</strong></div>
        <div className="usuario"><span>{usuario.nome}</span><button type="button" onClick={aoLogout}>Sair</button></div>
      </header>

      <section className="conteudo-dashboard">
        <div className="titulo-dashboard">
          <div>
            <p className="eyebrow">PAINEL PRINCIPAL</p>
            <h1>Meus dispositivos</h1>
          </div>
          <button className="botao-principal adicionar" type="button" onClick={novo} aria-label="Adicionar dispositivo" title="Adicionar dispositivo">+ Adicionar dispositivo</button>
        </div>

        <div className="cards-resumo">
          <div><span>Dispositivos</span><strong>{dispositivos.length}</strong></div>
          <div><span>Online</span><strong>{dispositivos.filter((item) => item.status === 'online').length}</strong></div>
          <div><span>Offline</span><strong>{dispositivos.filter((item) => item.status === 'offline').length}</strong></div>
        </div>

        <MensagemRetorno mensagem={mensagem} />

        <div className="grade-dashboard">
          <section className="lista-card">
            <h2>Dispositivos cadastrados</h2>
            {carregandoLista ? <p>Carregando dispositivos...</p> : (
              <ListaDispositivos dispositivos={dispositivos} aoEditar={editar} aoExcluir={excluir} />
            )}
          </section>

          {mostrarFormulario && (
            <aside className="painel-formulario">
              <FormularioDispositivo
                dispositivoEditando={dispositivoEditando}
                aoSalvar={salvar}
                aoCancelar={() => setMostrarFormulario(false)}
                carregando={carregando}
              />
            </aside>
          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
