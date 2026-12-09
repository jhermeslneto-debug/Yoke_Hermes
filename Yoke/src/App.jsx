import { useState } from 'react'
import { CardSonho } from './Components/Card_Sonho/Card_Sonho'
import { opcoesSonhos } from './data/Sonhos'

export default function App() {
  const [sonhoSelecionado, setSonhoSelecionado] = useState(null)

  return (
    <main className="app-container">
      {/* Logo e Títulos */}
      <header>
        <h1 className="logo-texto">AJ1</h1>
        <h2 className="titulo-pagina">Meu Futuro Yoke</h2>
        <p className="subtitulo-pagina">
          Olá! Para começar, conte pra gente: qual <br/>
          o seu maior sonho?
        </p>
      </header>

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