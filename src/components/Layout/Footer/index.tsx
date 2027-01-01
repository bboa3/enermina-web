import LogoImg from '@/assets/images/Logo'
import { site } from '@/config/site'
import { footerNavigation } from '@/utils/navigation'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black-950 px-4 py-12 text-black-300">
      <div className="mx-auto max-w-screen-xl text-center">
        <Link href="/" className="inline-flex flex-wrap items-center justify-center gap-3 text-xl font-semibold text-white">
          <LogoImg className="h-10 w-10" />
          Enermina - Local Content Developers
        </Link>

        <p className="mx-auto my-6 max-w-3xl">{site.description}</p>

        <ul className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-white">
          {footerNavigation.map(link => (
            <li key={link.href}>
              <Link href={link.href} className="hover:underline">{link.name}</Link>
            </li>
          ))}
        </ul>

        <p className="mb-6">
          Linha Verde:{' '}
          {site.phones.map(({ label, href }, index) => (
            <span key={href}>
              {index > 0 && ' | '}
              <a href={href} className="whitespace-nowrap hover:underline">{label}</a>
            </span>
          ))}
        </p>

        <p className="text-sm text-black-400">© {new Date().getFullYear()} {site.company}</p>
      </div>
    </footer>
  )
}

export default Footer
