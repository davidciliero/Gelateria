import styles from "./Footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      <div className={styles.container}>
        
        <div>
          <img src="/logo.png" alt="Logo da Gelateria" className={styles.logo}/>
        </div>

        <div>
          <h4>ENDEREÇO</h4>
          <p>Av. Bernardino de Campos, 98</p>
          <p>São Paulo, SP 12345-678</p>
        </div>

        <div>
          <h4>CONTATO</h4>
          <p>(11) 99999-9999</p>
          <p>contato@gelateria.com</p>
        </div>

        <div>
          <h4>HORÁRIOS</h4>
          <p>ABERTO TODOS OS DIAS</p>
          <p>10h às 22h</p>
        </div>

      </div>

      <div className={styles.copy}>
        © 2026 Gelateria - Todos os direitos reservados
      </div>

    </footer>
  )
}