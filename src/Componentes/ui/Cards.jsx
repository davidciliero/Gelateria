import styles from "./Cards.module.css"

export default function Card({ imagem, titulo, descricao }) {
  return (
    <div className={styles.card}>
      <img src={imagem} alt={titulo} />
      <div className={styles.info}>
        <h3>{titulo}</h3>
        <p>{descricao}</p>
      </div>
    </div>
  )
}