import appUserImg from '@/assets/images/enermina-app.webp';
import HeroContainer from '@/components/Academy/HeroContainer';
import CarouselSwiper from '@/components/Carousel';
import Link from 'next/link';
import PrimaryButton from '../Buttons/Primary';

const courses = [
  {
    id: 'course-1',
    img: appUserImg,
    title: 'O Livro de Conteúdo Local',
  },
  {
    id: 'course-2',
    img: appUserImg,
    title: 'Exame de Conteúdo Local',
  },
  {
    id: 'course-3',
    img: appUserImg,
    title: 'Índice Social de Responsabilidade Social',
  }
]

const HeroSectionSwiper = () => {
  return (
    <section className="h-screen w-screen">
      <CarouselSwiper
        Items={
          courses.map((course) => (
            <HeroContainer key={course.id} bgImage={course.img}>
              <div className="text-center">
                <h2 className="text-4xl md:text-6xl text-white font-bold mb-4">{course.title}</h2>
                <PrimaryButton asChild>
                  <Link href="https://app.jotform.com/242935086162560?utm_source=jotform_pwa" target="_blank" rel="noreferrer">
                    Inscreva-se agora
                  </Link>
                </PrimaryButton>
              </div>
            </HeroContainer>
          ))
        }
      />
    </section>
  );
};

export default HeroSectionSwiper;