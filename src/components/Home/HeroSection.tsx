'use client';

import AppleBrandIcon from '@/assets/icons/AppleBrandIcon';
import PlayStoreIcon from '@/assets/icons/PlayStoreIcon';
import enerminaGifDesktop from '@/assets/video/enermina-desktop.gif';
import enerminaGifMobile from '@/assets/video/enermina-mobile.gif';
import PrimaryButton from '@/components/Buttons/Primary';
import SecondaryButton from '@/components/Buttons/Secondary';
import Image from 'next/image';
import Link from 'next/link';
import { useMediaQuery } from 'react-responsive';

const HeroSection = () => {
  const isDesktopOrLaptop = useMediaQuery({ minWidth: 1024 });
  const isTabletOrMobile = useMediaQuery({ maxWidth: 1023 });

  return (
    <section className="w-full min-h-screen relative bg-black overflow-hidden">
      <div className="absolute w-full h-full inset-0">
        {isDesktopOrLaptop && (
          <Image
            width={500}
            height={500}
            className="w-full h-full object-cover"
            src={enerminaGifDesktop}
            alt="Missão Enermina"
          />
        )}
        {isTabletOrMobile && (
          <Image
            width={500}
            height={500}
            className="w-full h-full object-cover"
            src={enerminaGifMobile}
            alt="Missão Enermina"
          />
        )}
        <div className="absolute w-full h-full inset-0 aspect-1097/845 bg-linear-to-tr from-black-950 to-primary-950 opacity-70"></div>
      </div>

      <div className="w-full h-full relative pt-24 pb-4 md:pb-8 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-7xl h-full justify-center items-center flex px-4 lg:px-8">
          <div className="mx-auto my-auto w-full lg:mx-0 flex flex-col items-center">
            <h1 className="text-5xl font-bold tracking-tight text-white md:text-6xl text-center">
              Explore o Poder da Enermina
            </h1>
            <p className="mt-2 md:mt-6 text-base md:text-lg leading-7 md:leading-8 text-black-200 text-center">
              Desbloqueie uma vasta gama de conhecimento e oportunidades nas indústrias de energia e extractivas de Moçambique. Baixe o aplicativo Enermina hoje!
            </p>
            <div className="mt-5 md:mt-10 max-w-62 md:max-w-full w-full flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4">
              <PrimaryButton asChild>
                <Link href="https://play.google.com/" target="_blank" rel="noreferrer">
                  <div className="flex items-center">
                    <PlayStoreIcon className="w-5 h-5 mr-2" />
                    Baixar para Android
                  </div>
                </Link>
              </PrimaryButton>
              <SecondaryButton asChild>
                <Link href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                  <div className="flex items-center bg-transparent">
                    <AppleBrandIcon className="w-5 h-5 mr-2" />
                    Baixar para iOS
                  </div>
                </Link>
              </SecondaryButton>
            </div>

            {
              isTabletOrMobile ? (
                <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                  <div className="bg-black-900/0 rounded-lg p-3 sm:col-span-2">
                    <p className="text-sm text-black-300 mt-1 italic">Conectando Moçambique</p>
                  </div>
                </div>
              ) : (
                <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                  <div className="bg-black-900/70 rounded-lg p-3">
                    <h3 className="text-lg font-semibold text-white">Enermina Documentos</h3>
                    <p className="text-sm text-black-300 mt-1">Acesse e gerencie documentos chave da indústria.</p>
                  </div>
                  <div className="bg-black-900/70 rounded-lg p-3">
                    <h3 className="text-lg font-semibold text-white">Enermina Empresas</h3>
                    <p className="text-sm text-black-300 mt-1">Conecte-se com empresas do sector energético.</p>
                  </div>
                  <div className="bg-black-900/70 rounded-lg p-3">
                    <h3 className="text-lg font-semibold text-white">Enermina Profissionais</h3>
                    <p className="text-sm text-black-300 mt-1">Encontre e conecte-se com profissionais da indústria.</p>
                  </div>
                  <div className="bg-black-900/70 rounded-lg p-2">
                    <h3 className="text-lg font-semibold text-white">Enermina Eventos</h3>
                    <p className="text-sm text-black-300 mt-1">Mantenha-se atualizado sobre eventos e conferências da indústria.</p>
                  </div>
                  <div className="bg-black-900/70 rounded-lg p-3 sm:col-span-2">
                    <h3 className="text-lg font-semibold text-white">Enermina Chat</h3>
                    <p className="text-sm text-black-300 mt-1">Comunique-se e colabore com outros usuários.</p>
                  </div>
                </div>
              )
            }
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;