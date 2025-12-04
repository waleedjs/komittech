import { CaretDoubleRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { Button } from "./Button";

interface blogCardProps {
  img: string;
  alt: string;
  title: string;
  route: string;
}

export const blogCard = ({ img, alt, title, route }: blogCardProps) => {
  return (
    <div className="bg-primary-light flex flex-col gap-6 border border-neutral rounded-2xl p-5 w-[395px] justify-start items-start">
      <img
        src={img}
        alt={alt}
        className=" w-[387px] object-cover hover:-translate-y-2 rounded-2xl transition-transform duration-300"
      />
      <p className="font-normal text-lg text-white">{title}</p>
      <Link to={route}>
        <Button
          variant="primary"
          className="px-4 py-2 flex gap-2 items-center bg-neutral text-white rounded-full"
        >
          Read More
          <CaretDoubleRight size={20} weight="bold" />
        </Button>
      </Link>
    </div>
  );
};
