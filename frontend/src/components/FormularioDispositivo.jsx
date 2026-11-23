import { useEffect, useState } from 'react';

const vazio = { nome: '', tipo: 'LED', placa: 'ESP32', pino: '', status: 'offline', intensidade: 0 };

function FormularioDispositivo({ dispositivoEditando, aoSalvar, aoCancelar, carregando }) {
  const [formulario, setFormulario] = useState(vazio);

  useEffect(() => {
    setFormulario(dispositivoEditando || vazio);
  }, [dispositivoEditando]);

  function atualizar(evento) {
    const { name, value } = evento.target;
    setFormulario({ ...formulario, [name]: name === 'intensidade' ? Number(value) : value });
  }

  function enviar(evento) {
    evento.preventDefault();
    aoSalvar(formulario);
  }

  return (
    <form className="form-dispositivo" onSubmit={enviar}>
      <div className="titulo-formulario">
        <h2>{dispositivoEditando ? 'Editar dispositivo' : 'Novo dispositivo'}</h2>
        {dispositivoEditando && <button type="button" className="fechar" onClick={aoCancelar}>×</button>}
      </div>

      <label>Nome
        <input name="nome" value={formulario.nome} onChange={atualizar} placeholder="Ex.: Lâmpada da sala" required />
      </label>
      <div className="linha-campos">
        <label>Tipo
          <select name="tipo" value={formulario.tipo} onChange={atualizar}>
            <option value="LED">LED</option>
            <option value="Sensor">Sensor</option>
            <option value="Motor">Motor</option>
            <option value="Outro">Outro</option>
          </select>
        </label>
        <label>Placa
          <select name="placa" value={formulario.placa} onChange={atualizar}>
            <option value="ESP32">ESP32</option>
            <option value="ESP8266">ESP8266</option>
            <option value="Arduino">Arduino</option>
            <option value="Raspberry Pi">Raspberry Pi</option>
          </select>
        </label>
      </div>
      <div className="linha-campos">
        <label>Pino
          <input name="pino" value={formulario.pino} onChange={atualizar} placeholder="Ex.: GPIO 2" required />
        </label>
        <label>Status
          <select name="status" value={formulario.status} onChange={atualizar}>
            <option value="offline">Offline</option>
            <option value="online">Online</option>
          </select>
        </label>
      </div>
      <label>Intensidade: {formulario.intensidade}%
        <input name="intensidade" type="range" min="0" max="100" value={formulario.intensidade} onChange={atualizar} />
      </label>

      <button className="botao-principal" type="submit" disabled={carregando}>
        {carregando ? 'Salvando...' : dispositivoEditando ? 'Salvar alterações' : 'Adicionar dispositivo'}
      </button>
    </form>
  );
}

export default FormularioDispositivo;
