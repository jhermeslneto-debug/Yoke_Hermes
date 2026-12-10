export function FormularioHeader({ titulo, onVoltar }) {
  return (
    <header className="formulario-header">
      <button
        type="button"
        className="btn-voltar"
        onClick={onVoltar}
        aria-label="Voltar"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
      </button>
      <h2 className="formulario-header-titulo">{titulo}</h2>
    </header>
  )
}