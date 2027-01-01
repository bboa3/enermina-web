import bookImg from '@/assets/images/livro-conteudo-local.webp';
import { site } from '@/config/site';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-primary-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center px-4 lg:min-h-[38rem] lg:px-8">
        <div className="w-full py-14 md:py-20 lg:w-1/2 lg:pr-10">
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl xl:text-6xl xl:leading-[1.1]">
            A plataforma do conteúdo local em Moçambique
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-primary-100">
            A Enermina liga empresas, profissionais e conhecimento aos projectos de energia e da indústria extractiva. Vamos conectar energias?
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.enrolUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white bg-white px-6 py-3.5 text-center font-semibold text-primary-950 hover:bg-primary-100"
            >
              Inscrever-me na Academia
            </a>
            <Link
              href="/fale-connosco/?motivo=parceria"
              className="rounded-lg border border-white/50 px-6 py-3.5 text-center font-semibold hover:bg-white/10"
            >
              Ser parceiro
            </Link>
          </div>
        </div>
      </div>

      {/* O corte diagonal repete o ângulo de 60° dos triângulos do logótipo. */}
      <div className="h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%] lg:[clip-path:polygon(0_0,100%_0,100%_100%,min(22rem,45%)_100%)]">
        <Image
          src={bookImg}
          alt="Participantes a ler O Livro de Conteúdo Local num evento da Enermina"
          priority
          className="h-full w-full object-cover object-[60%_30%]"
        />
      </div>
    </section>
  );
};

export default HeroSection;
