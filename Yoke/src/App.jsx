import { useState } from 'react'
import { Header } from './Components/Header/Header'
import { ListaCards } from './Components/ListaCards/ListaCards'
import { Formulario } from './Formulario.jsx'
import { Objetivo } from './Components/Objetivo/Objetivo.jsx'
import { Sucessao } from './Sucessao.jsx' 
import { Footer } from './Components/Footer/Footer.jsx'

export default function App() {
  const [sonhoSelecionado, setSonhoSelecionado] = useState(null)

  const ehSegundoCard =
    sonhoSelecionado?.id === 'crescendo' ||
    sonhoSelecionado?.titulo === 'Meu Dinheiro Crescendo' ||
    sonhoSelecionado === 'Meu Dinheiro Crescendo'

  const ehTerceiroCard =
    sonhoSelecionado?.id === 'heranca' ||
    sonhoSelecionado?.titulo === 'Herança para Quem Você Ama' ||
    sonhoSelecionado === 'Herança para Quem Você Ama'

  return (
    <main className="app-container">
      {!sonhoSelecionado ? (
        <>
          <Header />
          <ListaCards aoSelecionar={(item) => setSonhoSelecionado(item)} />
          <Footer />
        </>
      ) : ehSegundoCard ? (
        <Objetivo
          sonhoEscolhido={sonhoSelecionado}
          onVoltar={() => setSonhoSelecionado(null)}
        />
      ) : ehTerceiroCard ? (
        <Sucessao
          sonhoEscolhido={sonhoSelecionado}
          onVoltar={() => setSonhoSelecionado(null)}
        />
      ) : (
        <Formulario
          sonhoEscolhido={sonhoSelecionado}
          onVoltar={() => setSonhoSelecionado(null)}
        />
      )}
    </main>
  )
}