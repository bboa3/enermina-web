'use client';
import teamWorkingImg from '@/assets/images/team-working.webp';
import PrimaryButton from '@/components/Buttons/Primary';
import { ArrowDownOnSquareIcon, ArrowRightIcon, BuildingOfficeIcon, CalendarDaysIcon, ChatBubbleLeftRightIcon, DocumentIcon, UserGroupIcon } from '@heroicons/react/24/outline'; // Example icons
import Image from 'next/image';
import Link from 'next/link';

const FeatureSection = () => {
  return (
    <section className="bg-primary-50 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <Image
              src={teamWorkingImg}
              alt="Equipa Enermina"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-black-900 tracking-tight sm:text-4xl mb-6">
              Concebido para Colaboração e Insights Impactantes
            </h2>
            <p className="text-lg text-black-700 mb-8">
              Enermina é criada ser o ponto de convergência e base de dados única de documentos essenciais, empresas, profissionais, eventos e oportunidades locais em Moçambique.
            </p>

            <ul className="space-y-6">
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-10 w-10 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <DocumentIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Documentos</h3>
                    <p className="text-sm text-black-700">Vamos divulgar e rentabilizar suas ideias elevando a extensão científica, reporting compliance e acesso à informação essencial em Moçambique.</p>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-10 w-10 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <BuildingOfficeIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Empresas</h3>
                    <p className="text-sm text-black-700">Vamos posicionar sua marca no mercado para facilitar o procurement, due diligence, parcerias e ligações económicas em Moçambique.</p>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-10 w-10 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <UserGroupIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Profissionais</h3>
                    <p className="text-sm text-black-700">Vamos projectar carreiras facilitando a ligações profissionais, due diligence (data verification) e recrutamento em Moçambique.</p>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-10 w-10 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <CalendarDaysIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Eventos</h3>
                    <p className="text-sm text-black-700">Acesso ilimitado ao Networking, Parcerias, Negócios, Ligações Económicas, Profissionais e Científicas em Moçambique.</p>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-10 w-10 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <ChatBubbleLeftRightIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Messenger</h3>
                    <p className="text-sm text-black-700">Seguros em Privado Vamos Conversar, Partilhar Momentos e Ideias a Trabalhar.</p>
                  </div>
                  <ArrowRightIcon className="h-6 w-6 text-primary-600 ml-2" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className='w-full flex flex-col justify-center items-center mt-14 md:mt-24'>
          <h1 className="text-3xl font-bold tracking-tight text-black-900 md:text-5xl text-center">
            Pronto para experimentar estes benefícios em primeira mão?
          </h1>
          <p className="mt-2 md:mt-6 text-base md:text-lg leading-7 md:leading-8 text-black-700 text-center">
            Desbloqueie uma vasta gama de conhecimento e oportunidades nas indústrias de energia e extractivas de Moçambique. Baixe o aplicativo Enermina hoje!
          </p>
          <div className="mt-5 md:mt-10 max-w-62 md:max-w-full w-full flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4">
            <PrimaryButton asChild>
              <div className='flex items-center'>
                <ArrowDownOnSquareIcon className="w-6 h-6 mr-2" />
                <Link href="#cta">
                  Baixar aplicação Enermina
                </Link>
              </div>
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;