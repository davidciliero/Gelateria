import styles from "./Hero.module.css"

export default function Hero({ titulo, imagem }) {
  return (
    <section
      className={styles.hero} 
    >
      <div className={styles.image}>
        <img className={styles.image} src={imagem} alt={titulo} />
      </div>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1>{titulo}</h1>     
      </div>
    </section>
  )
}