import academyCarousel1Img from '@/assets/images/academy-carousel-1.webp';
import academyCarousel2Img from '@/assets/images/academy-carousel-2.webp';
import academyCarousel3Img from '@/assets/images/academy-carousel-3.webp';
import academyCarousel4Img from '@/assets/images/academy-carousel-4.webp';
import HeroContainer from '@/components/Academy/HeroContainer';
import CarouselSwiper from '@/components/Carousel';
import Link from 'next/link';
import PrimaryButton from '../Buttons/Primary';

const courses = [
  {
    id: 'academy-carousel-1',
    img: academyCarousel1Img,
    title: 'O Livro de Conteúdo Local',
  },
  {
    id: 'academy-carousel-2',
    img: academyCarousel2Img,
    title: 'Exame de Conteúdo Local',
  },
  {
    id: 'academy-carousel-3',
    img: academyCarousel3Img,
    title: 'Índice Social de Responsabilidade Social',
  },
  {
    id: 'academy-carousel-4',
    img: academyCarousel4Img,
    title: 'O Livro de Conteúdo Local',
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