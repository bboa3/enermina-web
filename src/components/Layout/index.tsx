import Footer from '@/components/Layout/Footer'
import Navbar from '@/components/Layout/Navbar'

interface Props {
  children: React.ReactNode
}

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className='w-full min-h-full flex-1 text-black-900'>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Layout;