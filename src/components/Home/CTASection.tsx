'use client';
import AppleBrandIcon from '@/assets/icons/AppleBrandIcon';
import PlayStoreIcon from '@/assets/icons/PlayStoreIcon';
import enerminaAppImg from '@/assets/images/enermina-app.webp';
import { PrimaryButtonLink } from '@/components/Buttons/Primary';
import { SecondaryButtonLink } from '@/components/Buttons/Secondary';
import Image from 'next/image';

const CTASection = () => {
  return (
    <section id="cta" className="bg-black-50 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-center md:text-left flex flex-col items-center">
            <h2 className="text-3xl font-bold tracking-tight text-black-900 sm:text-4xl">
              Pronto para desbloquear o poder da inteligência energética de Moçambique?
            </h2>
            <p className="mt-4 text-lg text-black-700">
              Acesse uma vasta gama de documentos, conecte-se com profissionais e empresas do sector, mantenha-se atualizado sobre eventos e participe em discussões, tudo num só lugar.
            </p>
            <div className="w-full max-w-[32rem] flex flex-col sm:flex-row gap-3">
              <PrimaryButtonLink href="https://play.google.com/" target="_blank" rel="noreferrer">
                <div className="flex items-center">
                  <PlayStoreIcon className="w-5 h-5 mr-2" />
                  Obter no Google Play
                </div>
              </PrimaryButtonLink>
              <SecondaryButtonLink href="https://www.apple.com/app-store/" target="_blank" rel="noreferrer">
                <div className="flex items-center bg-transparent">
                  <AppleBrandIcon className="w-5 h-5 mr-2" />
                  Baixar na App Store
                </div>
              </SecondaryButtonLink>
            </div>
          </div>

          <div className="relative w-full h-full max-h-[40rem]">
            <Image
              src={enerminaAppImg}
              alt="Aplicação Enermina num telemóvel"
              className="rounded-lg w-full h-full object-cover"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;