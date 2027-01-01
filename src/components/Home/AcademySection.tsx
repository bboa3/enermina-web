import conferenceImg from '@/assets/images/academy-carousel-2.webp';
import certificatesImg from '@/assets/images/academy-carousel-3.webp';
import { site } from '@/config/site';
import Image from 'next/image';
import Link from 'next/link';

const offers = [
  { title: 'O Livro de Conteúdo Local', text: 'O livro da Academia sobre a indústria extractiva e o conteúdo local.' },
  { title: 'Exame de Conteúdo Local', text: 'Avalie os seus conhecimentos sobre o conteúdo local em Moçambique.' },
  { title: 'Certificado do Conteúdo Local', text: 'Comprove a sua formação junto de empregadores e parceiros.' },
];

const AcademySection = () => {
  return (
    <section className="bg-primary-50 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance text-black-900 sm:text-4xl">
            Formação e certificação na Academia do Conteúdo Local
          </h2>
          <dl className="mt-8 divide-y divide-primary-200 border-y border-primary-200">
            {offers.map(({ title, text }) => (
              <div key={title} className="py-5">
                <dt className="text-lg font-semibold text-black-900">{title}</dt>
                <dd className="mt-1 leading-7 text-black-700">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={site.enrolUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-primary-950 px-6 py-3.5 text-center font-semibold text-white hover:bg-primary-900"
            >
              Inscrever-me na Academia
            </a>
            <Link href="/academia" className="text-center font-semibold text-primary-800 underline underline-offset-4 hover:text-primary-950">
              Conhecer a Academia
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <Image
            src={certificatesImg}
            alt="Grupo de participantes com os seus certificados na mão"
            className="aspect-[3/2] w-full rounded-lg object-cover object-top"
          />
          <Image
            src={conferenceImg}
            alt="Apresentação sobre como desenvolver o conteúdo local em Moçambique"
            className="aspect-[5/2] w-full rounded-lg object-cover object-[50%_35%]"
          />
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
