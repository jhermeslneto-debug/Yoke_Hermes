import { useState } from 'react'
import { FormularioHeader } from './Components/FormularioHeader/FormularioHeader.jsx'
import { BarraProgresso } from './Components/BarraProgresso/BarraProgresso.jsx'
import { CampoInput } from './Components/CampoInput/CampoInput.jsx'
import { BotaoContinuar } from './Components/BotaoContinuar/BotaoContinuar.jsx'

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
      <FormularioHeader titulo="Planeje seu futuro" onVoltar={onVoltar} />

      <BarraProgresso etapaAtual={1} totalEtapas={3} />

      <h1 className="formulario-titulo">
        Para começar, precisamos <br /> te conhecer melhor.
      </h1>

      <form className="formulario-campos" onSubmit={handleContinuar}>
        <CampoInput
          id="idade"
          label="Quantos anos você tem hoje?"
          placeholder="Ex: 35"
          value={idade}
          onChange={setIdade}
          required
        />

        <CampoInput
          id="contribuicao"
          label="Há quanto tempo você contribui?"
          placeholder="Ex: 10"
          value={tempoContribuicao}
          onChange={setTempoContribuicao}
          ajuda="Tempo total que você já contribui para a previdência"
          required
        />

        <CampoInput
          id="renda"
          label="Quanto você gostaria de receber por mês no futuro?"
          placeholder="R$ Ex: 5.000,00"
          value={rendaDesejada}
          onChange={setRendaDesejada}
          required
        />

        <BotaoContinuar texto="Continuar" />
      </form>
    </div>
  )
}