import Footer from '@/components/Layout/Footer'
import Navbar from '@/components/Layout/Navbar'

interface Props {
  children: React.ReactNode
  /** Menu transparente sobre a imagem de topo, até o visitante fazer scroll. */
  overHero?: boolean
}

const Layout: React.FC<Props> = ({ children, overHero = false }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar overHero={overHero} />
      <main className={`w-full flex-1 text-black-900 ${overHero ? '' : 'pt-16'}`}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout;
