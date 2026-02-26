import Hero from "../Componentes/sections/Hero"
import styles from "./page.module.css"

export default function Home() {
  return (
    <>
      < Hero 
        titulo="SORVETE ARTESANAL"
        imagem="/banner-sorvete2.jpg"
    />
      <section className={styles.bloco}>
        <div className={styles.imagem}>
          <img src="/banner-sabores.jpg" alt="Sabores" />
        </div>
        <div className={styles.texto}>
          <h2>Nossos produtos</h2>
          <h4>Novos e deliciosos!</h4>
          <p>
            Sorvete bom é aquele feito com os melhores ingredientes! Aqui na gelateria todos os nossos produtos são naturais, à base de frutas e sem nenhum conservante! Também temos opções sem lactose e sem açúcar. Venha conhecer e perceber que tem como o sorvete ser delicioso e saudável ao mesmo tempo!
          </p>
        </div>
      </section>

      <section className={`${styles.bloco} ${styles.reverso}`}>
        <div className={styles.imagem}>
          <img src="/eventos-image.jpg" alt="Eventos" />
        </div>
        <div className={styles.texto}>
          <h2>NOSSOS EVENTOS</h2>
          <h4>Delicias com sorvete!</h4>
          <p>
            Mais do que uma sorveteria, uma extensão da sua casa! Estamos aqui prontinhos para te atender e oferecer os melhores eventos com os melhores sorvete da sua vida! Venha nos conhecer e passar um tempo aqui com a gente.
          </p>
        </div>
      </section>

      <section className={styles.bloco}>
        <div className={styles.imagem}>
          <img src="/sobre-image.jpg" alt="Sobre" />
        </div>
        <div className={styles.texto}>
          <h2>SOBRE NÓS</h2>
          <h4>Alegria em cada casquinha!</h4>
          <p>
           Venha tomar o melhor sorvete da região aqui com a gente! Nós estamos há anos no mercado produzindo o que tem de melhor para o 	nosso cliente e você não pode ficar fora dessa. Venha nos fazer uma visita e aproveite o melhor atendimento e o melhor sorvete da cidade. 
          </p>
        </div>
      </section>
    </>
  )
}