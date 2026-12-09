export function CardSonho({ icone, titulo, descricao, ativo, onClick }) {
  return (
    <div 
      className={`card-sonho ${ativo ? 'ativo' : ''}`} 
      onClick={onClick}
    >
      <div className="card-icone">
        {icone}
      </div>
      <h3 className="card-titulo">{titulo}</h3>
      <p className="card-descricao">{descricao}</p>
    </div>
  )
}