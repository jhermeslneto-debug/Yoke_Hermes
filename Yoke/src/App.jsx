import { useState } from 'react'
import { Header } from './Components/Header/Header'
import { CardSonho } from './Components/CardSonho/CardSonho'
import { opcoesSonhos } from './Sonhos/Sonhos.jsx'

export default function App() {
  const [sonhoSelecionado, setSonhoSelecionado] = useState(null)

  return (
    <main className="app-container">
      <Header/>

      {/* Lista com os 3 Cartões */}
      <section className="lista-cards">
        {opcoesSonhos.map((item) => (
          <CardSonho
            key={item.id}
            icone={item.icone}
            titulo={item.titulo}
            descricao={item.descricao}
            ativo={sonhoSelecionado === item.id}
            onClick={() => setSonhoSelecionado(item.id)}
          />
        ))}
      </section>

      {/* Indicador de Passo */}
      <footer className="paginacao-passos">
        <div className="dots">
          <span className="dot ativo"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
        <span className="texto-passo">Passo 1 de 3</span>
      </footer>
    </main>
  )
}