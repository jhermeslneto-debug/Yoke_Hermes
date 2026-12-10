export function BotaoContinuar({ texto = 'Continuar', onClick, type = 'submit' }) {
  return (
    <button type={type} className="btn-continuar" onClick={onClick}>
      {texto}
    </button>
  )
}