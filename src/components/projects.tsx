import { useRef } from "react";
import { Button } from "./Button";
import { Sparkle, Mouse, ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SwiperRef } from "swiper/react";
import { Pagination, Autoplay, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export const Projects = () => {
  const swiperRef = useRef<SwiperRef>(null);

  const images = [
    "/img/project1.png",
    "/img/project2.png",
    "/img/project3.png",
    "/img/project4.png",
    "/img/project5.png",
    "/img/project6.png",
    "/img/project7.png",
    "/img/project8.png",
    "/img/project9.png",
    "/img/project10.png",
  ];

  return (
    <div className="w-full bg-full-black xl:py-16 py-10 flex justify-center">
      {" "}
      <div className="max-w-[1290px] w-full flex flex-col gap-4 px-4">
        {/* TOP SECTION */}{" "}
        <div className="flex flex-col gap-4">
          {" "}
          <div className="flex flex-col gap-10">
            {" "}
            <Button variant="piles" className="w-fit">
              {" "}
              <Sparkle size={20} weight="thin" />
              <p className=" text-sm ">Recent Work Projects</p>{" "}
            </Button>{" "}
            <h2 className="text-white font-bold text-4xl">
              A Showcase of My Recent Projects{" "}
            </h2>{" "}
          </div>{" "}
          <div className="flex gap-4 xl:-mt-14 mt-0 justify-end">
            <button
              onClick={() => swiperRef.current?.swiper.slidePrev()}
              className="bg-neutral text-white p-2 rounded-full"
            >
              {" "}
              <ArrowLeft size={24} weight="light" />{" "}
            </button>
            <button
              onClick={() => swiperRef.current?.swiper.slideNext()}
              className="bg-neutral text-white p-2 rounded-full"
            >
              {" "}
              <ArrowRight size={24} weight="light" />{" "}
            </button>{" "}
          </div>{" "}
        </div>
        ```
        {/* PROJECT SLIDER */}
        <Swiper
          ref={swiperRef}
          modules={[Pagination, Autoplay, Mousewheel]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          mousewheel={{ sensitivity: 0.5 }}
          spaceBetween={30}
          slidesPerView={1}
          slidesPerGroup={1}
          breakpoints={{
            640: {
              slidesPerView: 2,
              slidesPerGroup: 1,
            },
            768: {
              slidesPerView: 3,
              slidesPerGroup: 1,
            },
          }}
          className="w-full"
        >
          {images.map((src, i) => (
            <SwiperSlide key={i}>
              <div
                className="w-full h-[450px] overflow-hidden relative rounded-xl shadow-lg border border-white/10"
                onMouseEnter={() => swiperRef.current?.swiper.autoplay.stop()}
              >
                <img
                  src={src}
                  alt="project"
                  className="w-full h-auto transform transition-transform duration-15000 ease-out hover:-translate-y-full"
                />
                <Mouse
                  size={24}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-black opacity-50"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
