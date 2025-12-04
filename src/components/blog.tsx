import { Sparkle } from "@phosphor-icons/react";

import { Button } from "./Button";
import { blogCard as BlogCard } from "./blogcard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export const Blog = () => {
  const blog = [
    {
      img: "/img/blog6.jpeg",
      alt: "SEO",
      title: "How to Build a Landing Page That Actually Works",
      route: "/our-services/seo",
    },
    {
      img: "/img/blog2.jpeg",
      alt: "Software",
      title: "How to Build a Landing Page That Actually Works",
      route: "/our-services/software-services",
    },
    {
      img: "/img/blog3.jpeg",
      alt: "Paid Advertising",
      title: "The Power of Doing Less in Product Development",
      route: "/our-services/paid-advertising",
    },
    {
      img: "/img/blog5.jpg",
      alt: "Web Development",
      title:
        "No-Code & Low-Code Tools: When They Make Sense and When They Don’t",
      route: "/our-services/web-design",
    },
    {
      img: "/img/blog1.jpeg",
      alt: "Digital Marketing",
      title: "What Makes a Great Business Website Design in 2025",
      route: "/our-services/digital-marketing",
    },
    {
      img: "/img/blog4.jpeg",
      alt: "Software Solutions",
      title: "How AI Workflow Automation Helps Small Businesses Save Time",
      route: "/our-services/software-solutions",
    },
  ];

  return (
    <div className="w-full bg-primary-light xl:py-16 py-10 flex justify-center">
      <div className="max-w-[1290px] w-full flex flex-col gap-5 md:gap-10 px-4">
        <div className="flex flex-col gap-5 justify-start items-start ">
          <Button
            variant="piles"
            className="flex gap-2 items-center font-normal "
          >
            <Sparkle size={20} weight="thin" />
            <p className="text - [13px]">Check Out Some of Our News</p>
          </Button>

          <p className="text-white text-2xl md:text-4xl font-semibold">
            Latest News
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
          {blog.map((blog, index) => (
            <SwiperSlide key={index}>
              <BlogCard {...blog} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
