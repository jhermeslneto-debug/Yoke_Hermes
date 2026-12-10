import { useState } from 'react'
import { Header } from './Components/Header/Header'
import { ListaCards } from './Components/ListaCards/ListaCards'
import { Formulario } from './Formulario.jsx'
import { Footer } from './Components/Footer/Footer.jsx'

export default function App() {
  const [sonhoSelecionado, setSonhoSelecionado] = useState(null)

  return (
    <main className="app-container">
      {!sonhoSelecionado ? (
        <>
          <Header />

          <ListaCards aoSelecionar={(item) => setSonhoSelecionado(item)} />

          <Footer/>
        </>
      ) : (
        <Formulario
          sonhoEscolhido={sonhoSelecionado}
          onVoltar={() => setSonhoSelecionado(null)}
        />
      )}
    </main>
  )
}