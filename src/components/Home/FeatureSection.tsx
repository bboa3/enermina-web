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
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-black-900 tracking-tight sm:text-4xl mb-6">
              Concebido para Colaboração e Insights Impactantes
            </h2>
            <p className="text-lg text-black-700 mb-8">
              A Enermina foi criada para proporcionar ótimas experiências, conectando você com a informação e as pessoas certas nas indústrias de energia e extractivas de Moçambique. Acesse recursos chave, faça networking com profissionais e mantenha-se informado sem esforço.
            </p>

            <ul className="space-y-6">
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-8 w-8 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <DocumentIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Documentos</h3>
                    <p className="text-sm text-black-700">Acesse e gerencie uma vasta biblioteca de documentos relacionados à indústria.</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-8 w-8 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <BuildingOfficeIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Empresas</h3>
                    <p className="text-sm text-black-700">Conecte-se com empresas líderes nos sectores de energia e extractivos.</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-8 w-8 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <UserGroupIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Profissionais</h3>
                    <p className="text-sm text-black-700">Encontre e faça networking com profissionais da sua área.</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-8 w-8 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <CalendarDaysIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Eventos</h3>
                    <p className="text-sm text-black-700">Mantenha-se informado sobre os próximos eventos e conferências da indústria.</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-primary-600 ml-2" />
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center text-black-700 hover:text-black-900">
                  <div className='h-8 w-8 flex justify-center items-center p-1.5 bg-primary-100 rounded-full mr-4'>
                    <ChatBubbleLeftRightIcon className="h-full w-full text-primary-600" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-black-900">Enermina Chat</h3>
                    <p className="text-sm text-black-700">Colabore e comunique-se com outros usuários da Enermina.</p>
                  </div>
                  <ArrowRightIcon className="h-5 w-5 text-primary-600 ml-2" />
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