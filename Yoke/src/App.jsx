import { useState } from 'react'
import { Header } from './Components/Header/Header'
import { ListaCards } from './Components/ListaCards/ListaCards'
import { Formulario } from './Components/Formulario/Formulario'

export default function App() {
  const [sonhoSelecionado, setSonhoSelecionado] = useState(null)

  return (
    <main className="app-container">
      {!sonhoSelecionado ? (
        <>
          <Header />

          <ListaCards aoSelecionar={(item) => setSonhoSelecionado(item)} />

          <footer className="paginacao-passos">
            <div className="dots">
              <span className="dot ativo"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <span className="texto-passo">Passo 1 de 3</span>
          </footer>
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