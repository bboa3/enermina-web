import { site } from '@/config/site';
import Link from 'next/link';

const ContactSection = () => {
  return (
    <section className="bg-primary-950 py-16 text-white md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Quer trabalhar connosco no conteúdo local?
          </h2>
          <p className="mt-4 text-lg leading-8 text-primary-100">
            Fale com a equipa sobre parcerias, formação ou a presença da sua empresa na plataforma.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Link href="/fale-connosco" className="rounded-lg border border-white bg-white px-6 py-3.5 text-center font-semibold text-primary-950 hover:bg-primary-100">
            Enviar mensagem
          </Link>
          <a href={site.phones[0].href} className="rounded-lg border border-white/50 px-6 py-3.5 text-center font-semibold whitespace-nowrap hover:bg-white/10">
            Ligar {site.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
