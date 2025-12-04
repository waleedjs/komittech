import { CaretDoubleRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Button } from "./Button";

interface ServiceCardProps {
  img: string;
  alt: string;
  title: string;
  route: string;
}

export const ServiceCard = ({ img, alt, title, route }: ServiceCardProps) => {
  return (
    <div className="bg-primary-light flex flex-col gap-6 border border-neutral rounded-2xl p-5 w-[395px]  justify-start items-start">
      <img
        src={img}
        alt={alt}
        className="w-full h-[250px] object-cover hover:-translate-y-2 transition-transform duration-300 rounded-2xl"
      />
      <p className="font-semibold text-2xl text-white">{title}</p>
      <Link to={route}>
        <Button
          variant="primary"
          className="px-4 py-2 flex gap-2 items-center "
        >
          Read More
          <CaretDoubleRight size={20} weight="bold" />
        </Button>
      </Link>
    </div>
  );
};
