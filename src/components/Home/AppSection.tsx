import appImg from '@/assets/images/app-preview.webp';
import StoreButtons from '@/components/StoreButtons';
import { hasApp } from '@/config/site';
import Image from 'next/image';

const AppSection = () => {
  return (
    <section className="overflow-hidden bg-white pt-16 md:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 md:grid-cols-2 lg:px-8">
        <div className="md:pb-20">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-black-900">
            A Enermina no seu telemóvel
          </h2>
          <p className="mt-4 mb-6 text-lg leading-8 text-black-700">
            Consulte documentos, encontre empresas e publique oportunidades e eventos a partir da aplicação.
          </p>
          {hasApp
            ? <StoreButtons />
            : <p className="font-semibold text-black-900">Brevemente no Google Play e na App Store.</p>}
        </div>
        <Image
          src={appImg}
          alt="Ecrã da aplicação Enermina com documentos e empresas"
          className="mx-auto w-full max-w-sm self-end"
        />
      </div>
    </section>
  );
};

export default AppSection;
