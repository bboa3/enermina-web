import LogoImg from '@/assets/images/Logo'
import Link from 'next/link'

const footerLinks = [
  { name: 'Sobre-nós', href: '/academia' },
  { name: 'Notícias', href: '/noticias' },
  { name: 'Podcasts', href: '/podcasts' },
  { name: 'Fotografias', href: '/fotografias' },
  { name: 'Projetos', href: '/projetos' },
  { name: 'Contactos', href: '/contactos' },
  { name: 'Termos e Condições', href: '/termos' },
  { name: 'Política de Privacidade', href: '/politicas' },
]

const Footer = () => {
  return (
    <footer className="p-4 bg-black-950 md:p-8 lg:p-10">
      <div className="mx-auto max-w-screen-xl text-center">
        <Link href="/" className="flex justify-center items-center  flex-wrap text-2xl font-semibold text-black-500">
          <LogoImg className="mb-2 md:mb-0 mr-2 h-10 w-10" />
          Enermina - Local Content Developers
        </Link>

        <p className="my-6 text-black-500">Todo Moçambique na mão: documentos, profissionais, empresas e eventos locais. Enermina é para todo o Conteúdo Local e Global Conectando Moçambique.</p>

        <ul className="flex flex-wrap justify-center items-center mb-6 text-black-50">
          {footerLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="mr-4 hover:underline md:mr-6"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <span className="text-sm text-black-500 sm:text-center">
          &copy; 2017-2025{' '}
          <Link href="/" className="hover:underline">
            Mozambique Energy Intelligence, LDA
          </Link>. Todos direitos reservados.
        </span>
      </div>
    </footer>
  )
}

export default Footer