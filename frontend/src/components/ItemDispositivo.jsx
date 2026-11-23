function ItemDispositivo({ dispositivo, aoEditar, aoExcluir }) {
  return (
    <article className="item-dispositivo">
      <div className="icone-dispositivo">{dispositivo.tipo === 'LED' ? '◉' : '⌁'}</div>
      <div className="info-dispositivo">
        <div className="linha-titulo">
          <h3>{dispositivo.nome}</h3>
          <span className={`status ${dispositivo.status}`}>{dispositivo.status}</span>
        </div>
        <p>{dispositivo.tipo} • {dispositivo.placa} • Pino {dispositivo.pino}</p>
        {dispositivo.tipo === 'LED' && (
          <div className="barra-container">
            <div className="barra"><span style={{ width: `${dispositivo.intensidade}%` }} /></div>
            <strong>{dispositivo.intensidade}%</strong>
          </div>
        )}
      </div>
      <div className="acoes-dispositivo">
        <button type="button" className="botao-editar" onClick={() => aoEditar(dispositivo)}>Editar</button>
        <button type="button" className="botao-excluir" onClick={() => aoExcluir(dispositivo.id)}>Excluir</button>
      </div>
    </article>
  );
}

export default ItemDispositivo;
