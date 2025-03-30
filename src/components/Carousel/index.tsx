"use client";
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

interface Props {
  Items: React.ReactNode[]
}

const CarouselSwiper: React.FC<Props> = ({ Items }) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      spaceBetween={0}
      slidesPerView={1}
      loop={true}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      effect="fade"
      fadeEffect={{
        crossFade: true
      }}
      className="h-full w-full"
    >
      {
        Items.map((item, index) => (
          <SwiperSlide key={index} className="h-full w-full">
            {item}
          </SwiperSlide>
        ))
      }
    </Swiper>
  );
};

export default CarouselSwiper;