import { Button } from "./Button";
import { Sparkle, Quotes, Star } from "@phosphor-icons/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export const TextCard = () => {
  return (
    <div className="w-full bg-black xl:py-16 py-10 flex justify-center">
      <div className="max-w-[1290px] w-full flex flex-col gap-5 md:gap-10 px-4">
        {/* Heading */}
        <div className="flex flex-col gap-5 justify-start items-start ">
          <Button
            variant="piles"
            className="flex gap-2 items-center font-normal text-[13px]"
          >
            <Sparkle size={20} weight="thin" />
            <p className="text-[13px]"> Testimonials </p>
          </Button>

          <p className="text-white text-2xl md:text-4xl font-semibold">
            Client Reviews
          </p>
        </div>

        {/* SLIDER */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2500 }}
          loop={true}
          modules={[Pagination, Autoplay]}
          className="w-full \!pb-12"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="border border-[#363636] rounded-2xl flex flex-col gap-9 py-8 px-10 h-full justify-center items-center bg-[#0f0f0f]">
              <Quotes size={55} weight="thin" className="text-neutral" />
              <p className="leading-7 text-light-gray text-center font-normal">
                Kommit Tech boosted our online presence with top-notch digital
                marketing. Highly recommended!
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    weight="fill"
                    className="text-yellow-400"
                  />
                ))}
              </div>
              <h3 className="text-white font-semibold text-lg">
                Emily Johnson
              </h3>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="border border-[#363636] rounded-2xl flex flex-col gap-9 py-8 px-10 h-full justify-center items-center bg-[#0f0f0f]">
              <Quotes size={55} weight="thin" className="text-neutral" />
              <p className="leading-7 text-light-gray text-center font-normal">
                Amazing results! Our sales doubled within weeks.
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    weight="fill"
                    className="text-yellow-400"
                  />
                ))}
              </div>
              <h3 className="text-white font-semibold text-lg">
                Samantha Reynolds
              </h3>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="border border-[#363636] rounded-2xl flex flex-col gap-9 py-8 px-10 h-full justify-center items-center bg-[#0f0f0f]">
              <Quotes size={55} weight="thin" className="text-neutral" />
              <p className="leading-7 text-light-gray text-center font-normal">
                Excellent marketing strategy & execution.
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    weight="fill"
                    className="text-yellow-400"
                  />
                ))}
              </div>
              <h3 className="text-white font-semibold text-lg">
                Michael Brown
              </h3>
            </div>
          </SwiperSlide>

          {/* ⭐ Slide 4 (JHON SMITH) */}
          <SwiperSlide>
            <div className="border border-[#363636] rounded-2xl flex flex-col gap-9 py-8 px-10 h-full justify-center items-center bg-[#0f0f0f]">
              <Quotes size={55} weight="thin" className="text-neutral" />
              <p className="leading-7 text-light-gray text-center font-normal">
                Professional team and outstanding results. Loved working with
                them!
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    weight="fill"
                    className="text-yellow-400"
                  />
                ))}
              </div>
              <h3 className="text-white font-semibold text-lg">John Smith</h3>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};
