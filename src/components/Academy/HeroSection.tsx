import academyCarousel1Img from '@/assets/images/academy-carousel-1.webp';
import academyCarousel2Img from '@/assets/images/academy-carousel-2.webp';
import academyCarousel3Img from '@/assets/images/academy-carousel-3.webp';
import academyCarousel4Img from '@/assets/images/academy-carousel-4.webp';
import HeroContainer from '@/components/Academy/HeroContainer';
import { PrimaryButtonLink } from '@/components/Buttons/Primary';
import CarouselSwiper from '@/components/Carousel';
import { site } from '@/config/site';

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
    title: 'Índice Social de Responsabilidade Industrial',
  },
  {
    id: 'academy-carousel-4',
    img: academyCarousel4Img,
    title: 'Certificado do Conteúdo Local',
  }
]

const HeroSectionSwiper = () => {
  return (
    <section className="h-[80vh] min-h-[28rem] w-full">
      <CarouselSwiper
        Items={
          courses.map((course) => (
            <HeroContainer key={course.id} bgImage={course.img}>
              <div className="text-center">
                <h2 className="text-3xl md:text-5xl text-white font-bold mb-4">{course.title}</h2>
                <PrimaryButtonLink href={site.enrolUrl} target="_blank" rel="noreferrer" className="mx-auto w-auto max-w-xs">
                  Inscreva-se agora
                </PrimaryButtonLink>
              </div>
            </HeroContainer>
          ))
        }
      />
    </section>
  );
};

export default HeroSectionSwiper;