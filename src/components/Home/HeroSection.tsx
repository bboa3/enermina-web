'use client';
import AppleBrandIcon from '@/assets/icons/AppleBrandIcon';
import PlayStoreIcon from '@/assets/icons/PlayStoreIcon';
import enerminaGif from '@/assets/video/enermina.gif';
import PrimaryButton from '@/components/Buttons/Primary';
import SecondaryButton from '@/components/Buttons/Secondary';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="w-full min-h-screen relative bg-black overflow-hidden">
      <div className="absolute w-full h-full inset-0">
        <Image
          width={500}
          height={500}
          className="w-full h-full object-cover"
          src={enerminaGif}
          alt="Missão Enermina"
        />
        <div className="absolute w-full h-full inset-0 aspect-1097/845 bg-linear-to-tr from-black-950 to-primary-950 opacity-70"></div>
      </div>

      <div className="w-full h-full relative py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto w-full lg:mx-0">
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl text-center">
              Explore the Power of Enermina
            </h1>
            <p className="mt-2 md:mt-6 text-base md:text-lg leading-7 md:leading-8 text-black-300 text-center">
              Unlock a wealth of knowledge and opportunities in Mozambique's energy and extractive industries. Download the Enermina app today!
            </p>
            <div className="mt-10 flex justify-center items-center gap-x-6">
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

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-black-800 bg-opacity-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white">Enermina Documents</h3>
                <p className="text-sm text-black-400 mt-1">Access and manage key industry documents.</p>
              </div>
              <div className="bg-black-800 bg-opacity-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white">Enermina Empresas</h3>
                <p className="text-sm text-black-400 mt-1">Connect with businesses in the energy sector.</p>
              </div>
              <div className="bg-black-800 bg-opacity-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white">Enermina Profissionais</h3>
                <p className="text-sm text-black-400 mt-1">Find and connect with industry professionals.</p>
              </div>
              <div className="bg-black-800 bg-opacity-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white">Enermina Eventos</h3>
                <p className="text-sm text-black-400 mt-1">Stay updated on industry events and conferences.</p>
              </div>
              <div className="bg-black-800 bg-opacity-50 rounded-lg p-4 sm:col-span-2">
                <h3 className="text-lg font-semibold text-white">Enermina Chat</h3>
                <p className="text-sm text-black-400 mt-1">Communicate and collaborate with other users.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;