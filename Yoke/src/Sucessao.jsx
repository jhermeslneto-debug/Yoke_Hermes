import { FormularioHeader } from './Components/FormularioHeader/FormularioHeader.jsx'
import { BotaoContinuar } from './Components/BotaoContinuar/BotaoContinuar.jsx'

export function Sucessao({
  sonhoEscolhido,
  onVoltar,
  onVerRecomendacoes,
}) {
  function handleAcao() {
    if (onVerRecomendacoes) {
      onVerRecomendacoes(sonhoEscolhido)
    } else {
      console.log('Ver Recomendações - Sucessão:', sonhoEscolhido)
    }
  }

  return (
    <div className="tela-formulario tela-sucessao">
      <FormularioHeader titulo="Sucessão" onVoltar={onVoltar} />

      <div className="sucessao-conteudo">
        <div className="sucessao-ilustracao-box">
          <img
            src="/sucessao-arvore.jpg"
            alt="Ilustração de uma árvore simbolizando segurança e sucessão familiar"
            className="sucessao-imagem"
          />
        </div>

        <h2 className="sucessao-titulo">Deixe segurança para sua família</h2>

        <p className="sucessao-descricao">
          Com a Yoke, seu dinheiro pode virar uma herança para quem você ama, e
          você ainda tem liberdade para usar se precisar.
        </p>
      </div>

      <BotaoContinuar texto="Ver Recomendações" onClick={handleAcao} />
    </div>
  )
}