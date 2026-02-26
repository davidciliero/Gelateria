import Topo from "../Componentes/Topo"
import Footer from "../Componentes/Footer"
import "./globals.css"

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <Topo />
        {children}
        <Footer />
      </body>
    </html>
  )
}