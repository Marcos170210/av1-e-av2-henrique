function MensagemRetorno({ mensagem }) {
  if (!mensagem) return null;

  return (
    <div className={`mensagem ${mensagem.tipo || 'erro'}`} role="alert">
      {mensagem.texto}
    </div>
  );
}

export default MensagemRetorno;
