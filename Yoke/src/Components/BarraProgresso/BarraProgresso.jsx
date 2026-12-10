export function BarraProgresso({ etapaAtual, totalEtapas }) {
  const porcentagem = (etapaAtual / totalEtapas) * 100

  return (
    <div className="progresso-etapa">
      <span className="texto-etapa">
        Etapa {etapaAtual} de {totalEtapas}
      </span>
      <div className="barra-progresso">
        <div
          className="barra-preenchida"
          style={{ width: `${porcentagem}%` }}
        ></div>
      </div>
    </div>
  )
}