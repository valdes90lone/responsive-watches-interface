import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCreative, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/effect-creative";


const WATCHESIMAGES = [
  { imgPath: "/src/assets/images/watches-1.png" },
  { imgPath: "/src/assets/images/watches-2.png" },
  { imgPath: "/src/assets/images/watches-3.png" },
];

function Carrousel() {
  
  return (
    <>
      <div className="flex flex-col relative home__images">
        <Swiper
          modules={[EffectCreative, Pagination, Autoplay]}
          effect="creative"
          spaceBetween={32}
          slidesPerView="auto"
          centeredSlides
          loop={true}
          grabCursor
          speed={600}
          creativeEffect={{
            prev: {
              translate: [-100, 0, -500],
              rotate: [0, 0, 15],
              opacity: 0,
            },
            next: {
              translate: [100, 0, -500],
              rotate: [0, 0, -15],

              opacity: 0,
            },
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{
            el: ".swiper-pagination",
            clickable: true,
          }}
        >
          {WATCHESIMAGES.map((item) => (
            <SwiperSlide key={item.imgPath}>
              <article className="flex justify-center items-center   ">
                <img
                  src={item.imgPath}
                  alt=""
                  className="w-80 h-[60%] object-fit object-cover relative"
                />
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-pagination"></div>
      </div>
    </>
  );
}
export default Carrousel;
