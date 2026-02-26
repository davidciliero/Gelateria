import styles from "./GridSabores.module.css"
import Card from "../ui/Cards"

export default function GridSabores() {
  const sabores = [
    {
      titulo: "Sorvete de Oreo",
      descricao: "Delicioso sorvete sabor Oreo. Uma explosão de sabor.",
      imagem: "sabor-oreo.png"
    },
    {
      titulo: "Sorvete Pistache",
      descricao: "Cremoso sorvete sabor pistache com pedacinhos de semente.",
      imagem: "sabor-pistache.png"
    },
    {
      titulo: "Sorvete Cookies & Avelã",
      descricao: "O nosso melhor sorvete. Você vai adorar o sabor.",
      imagem: "sabor-cookies-avela.png"
    },
    {
      titulo: "Sorvete de Kiwi",
      descricao: "Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C",
      imagem: "sorbet-kiwi.png"
    },
    {
      titulo: "Sorvete de Morango",
      descricao: "Sorvete de morango gourmet. Tradicional e saboroso.",
      imagem: "sorbet-morango.png"
    },
    {
      titulo: "Sorvete de Limão Siciliano",
      descricao: "O incrivel sorvete gourmet de limão siciliano vai te encantar.",
      imagem: "sorbet-limao.png"
    }
  ]

  return (
    <section className={styles.grid}>
      {sabores.map((sabor, index) => (
        <Card
          key={index}
          titulo={sabor.titulo}
          descricao={sabor.descricao}
          imagem={sabor.imagem}
        />
      ))}
    </section>
  )
}