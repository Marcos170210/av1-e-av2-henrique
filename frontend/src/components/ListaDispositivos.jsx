import ItemDispositivo from './ItemDispositivo';

function ListaDispositivos({ dispositivos, aoEditar, aoExcluir }) {
  if (!dispositivos.length) {
    return (
      <div className="estado-vazio">
        <span>⌁</span>
        <h3>Nenhum dispositivo cadastrado</h3>
        <p>Adicione seu primeiro dispositivo para começar.</p>
      </div>
    );
  }

  return (
    <div className="lista-dispositivos">
      {dispositivos.map((dispositivo) => (
        <ItemDispositivo
          key={dispositivo.id}
          dispositivo={dispositivo}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
        />
      ))}
    </div>
  );
}

export default ListaDispositivos;
