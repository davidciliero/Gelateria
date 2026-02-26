"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "./Topo.module.css"

export default function Topo() {
  const pathname = usePathname()

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src="/logo.png" alt="Logo Gelateria" className={styles.imagem} />
      </div>

      <nav className={styles.nav}>
        <Link 
          href="/" 
          className={pathname === "/" ? styles.active : ""}
        >
          Home
        </Link>

        <Link 
          href="/sabores" 
          className={pathname === "/sabores" ? styles.active : ""}
        >
          Sabores
        </Link>

        <Link 
          href="/sobre" 
          className={pathname === "/sobre" ? styles.active : ""}
        >
          Sobre
        </Link>
      </nav>
    </header>
  )
}