import Image, { StaticImageData } from 'next/image';

interface Props {
  children: React.ReactNode;
  bgImage: StaticImageData;
}

const HeroContainer: React.FC<Props> = ({ children, bgImage }) => {
  return (
    <section className="h-full w-full">
      <div className="w-full h-full bg-primary-950">
        <div className="h-full flex bg-gradient-to-tr from-primary-950 relative justify-between items-center overflow-hidden mx-auto w-full">
          <Image
            src={bgImage}
            alt="Cúrati App"
            priority={true}
            placeholder='blur'
            quality={100}
            sizes='(max-width: 640px) 1024px, (max-width: 1280px) 1880px, 100vw'
            className="mix-blend-overlay object-cover object-center h-full w-full absolute"
          />
          <div className="h-full w-full flex justify-center items-end p-8 pb-11 md:pb-16 z-10">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroContainer;
