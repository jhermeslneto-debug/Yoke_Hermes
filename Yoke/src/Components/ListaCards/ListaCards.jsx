import { CardSonho } from '../CardSonho/CardSonho.jsx'

export function ListaSonhos({ opcoes, selecionado, aoSelecionar }) {
  return (
    <section className="lista-cards">
      {opcoes.map((item) => (
        <CardSonho
          key={item.id}
          icone={item.icone}
          titulo={item.titulo}
          descricao={item.descricao}
          ativo={selecionado === item.id}
          onClick={() => aoSelecionar(item.id)}
        />
      ))}
    </section>
  )
}