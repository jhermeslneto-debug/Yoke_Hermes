import { useState } from 'react'
import { FormularioHeader } from '../FormularioHeader/FormularioHeader.jsx'
import { BotaoContinuar } from '../BotaoContinuar/BotaoContinuar.jsx'
import { Footer2 } from '../Footer2/Footer2.jsx'
import { CampoInput } from '../CampoInput/CampoInput.jsx'

export function Objetivo({ sonhoEscolhido, onVoltar }) {
  const [opcaoAtiva, setOpcaoAtiva] = useState('rendimento')
  const [idade, setIdade] = useState('')

  function handleContinuar(e) {
    e.preventDefault()
  }

  return (
    <div className="tela-formulario">
      <FormularioHeader titulo="Yoke Seguros" onVoltar={onVoltar} />

      <Footer2 />

      <h2 className="titulo-paginaL">Qual é o seu objetivo?</h2>

      <div className="seletor-objetivo" role="group" aria-label="Tipo de objetivo">
        <button
          type="button"
          aria-pressed={opcaoAtiva === 'rendimento'}
          className={`btn-opcao ${opcaoAtiva === 'rendimento' ? 'ativo' : ''}`}
          onClick={() => setOpcaoAtiva('rendimento')}
        >
          Rendimento Anual
        </button>

        <button
          type="button"
          aria-pressed={opcaoAtiva === 'valorTotal'}
          className={`btn-opcao ${opcaoAtiva === 'valorTotal' ? 'ativo' : ''}`}
          onClick={() => setOpcaoAtiva('valorTotal')}
        >
          Valor Total
        </button>
      </div>

      <h2 className='perguntamenor'>Quanto você espera que seu dinheiro<br/> renda por ano?</h2>

      <form className="formulario-campos" onSubmit={handleContinuar}>
        <CampoInput
          id="idade"
          type='text'
          value={idade}
          onChange={setIdade}
          required
        />
        <h2 className='subtitulo-pagina2'>Ex: 10% ao ano é um bom rendimento parecido com o CDI hoje.</h2>
      </form>

      

      <BotaoContinuar texto="Continuar" />
    </div>
  )
}