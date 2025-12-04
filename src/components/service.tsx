import { Sparkle } from "@phosphor-icons/react";

import { Button } from "./Button";
import { ServiceCard } from "./ServiceCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export const Services = () => {
  const services = [
    {
      img: "/img/seo.png",
      alt: "SEO",
      title: "SEO Services",
      route: "/our-services/seo",
    },
    {
      img: "/img/software-service.png",
      alt: "Software",
      title: "Software Services",
      route: "/our-services/software-services",
    },
    {
      img: "/img/paid.png",
      alt: "Paid Advertising",
      title: "Paid Digital Advertising",
      route: "/our-services/paid-advertising",
    },
    {
      img: "/img/web development.png",
      alt: "Web Development",
      title: "Web Design & Development",
      route: "/our-services/web-design",
    },
    {
      img: "/img/digital.png",
      alt: "Digital Marketing",
      title: "Digital Marketing Solutions",
      route: "/our-services/digital-marketing",
    },
    {
      img: "/img/Solutions.jpg",
      alt: "Software Solutions",
      title: "Software Solutions",
      route: "/our-services/software-solutions",
    },
  ];

  return (
    <div className="w-full bg-dark-black xl:py-16 py-10 flex justify-center">
      <div className="max-w-[1290px] w-full flex flex-col gap-5 md:gap-10 px-4">
        <div className="flex flex-col gap-5 justify-start items-start ">
          <Button
            variant="piles"
            className="flex gap-2 items-center font-normal "
          >
            <Sparkle size={20} weight="thin" />
            <p className="text - [13px]">Comprehensive Digital Services</p>
          </Button>

          <p className="text-white text-2xl md:text-4xl font-semibold">
            Your One-Stop Fix for Digital Expansion
          </p>
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          loop={true}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
          }}
          className="w-full"
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <ServiceCard {...service} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
