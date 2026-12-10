import { CardSonho } from '../CardSonho/CardSonho'
import { opcoesSonhos } from '../../data/Sonhos.jsx'

export function ListaCards({ aoSelecionar }) {
  return (
    <section className="lista-cards">
      {opcoesSonhos.map((item) => (
        <CardSonho
          key={item.id}
          icone={item.icone}
          titulo={item.titulo}
          descricao={item.descricao}
          onClick={() => aoSelecionar(item)}
        />
      ))}
    </section>
  )
}
 