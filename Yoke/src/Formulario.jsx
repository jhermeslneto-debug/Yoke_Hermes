import { useState } from 'react'

export function Formulario({ sonhoEscolhido, onVoltar }) {
  const [idade, setIdade] = useState('')
  const [tempoContribuicao, setTempoContribuicao] = useState('')
  const [rendaDesejada, setRendaDesejada] = useState('')

  function handleContinuar(e) {
    e.preventDefault()
    console.log({
      sonho: sonhoEscolhido,
      idade,
      tempoContribuicao,
      rendaDesejada,
    })
  }

  return (
    <div className="tela-formulario">
      <header className="topo-formulario">
        <button type="button" className="btn-voltar" onClick={onVoltar} aria-label="Voltar">
          ←
        </button>
        <h2 className="titulo-topo">Planeje seu futuro</h2>
      </header>

      <div className="progresso-etapa">
        <span className="texto-etapa">Etapa 1 de 3</span>
        <div className="barra-progresso">
          <div className="barra-preenchida"></div>
        </div>
      </div>

      <h1 className="titulo-formulario">
        Para começar, precisamos te conhecer melhor.
      </h1>

      <form className="form-planejamento" onSubmit={handleContinuar}>
        <div className="campo-grupo">
          <label htmlFor="idade">Quantos anos você tem hoje?</label>
          <input
            id="idade"
            type="number"
            placeholder="Ex: 35"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <div className="label-com-ajuda">
            <label htmlFor="contribuicao">Há quanto tempo você contribui?</label>
            <span className="icone-ajuda" title="Tempo total que você já contribui para a previdência">
              ?
            </span>
          </div>
          <input
            id="contribuicao"
            type="number"
            placeholder="Ex: 10"
            value={tempoContribuicao}
            onChange={(e) => setTempoContribuicao(e.target.value)}
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="renda">Quanto você gostaria de receber por mês no futuro?</label>
          <div className="input-moeda">
            <span className="prefixo-moeda">R$</span>
            <input
              id="renda"
              type="text"
              placeholder="Ex: 5.000,00"
              value={rendaDesejada}
              onChange={(e) => setRendaDesejada(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-continuar">
          Continuar
        </button>
      </form>
    </div>
  )
}