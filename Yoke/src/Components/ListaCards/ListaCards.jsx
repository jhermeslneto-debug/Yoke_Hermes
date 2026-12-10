import { opcoesSonhos } from '../../OpcoesSonho/Sonhos.jsx'
import { Card } from '../Card/Card.jsx'

export function ListaCards({ aoSelecionar }) {
  return (
    <section className="lista-cards">
      {opcoesSonhos.map((item) => (
        <Card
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
 