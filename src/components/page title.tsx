import { Link } from "react-router-dom";

interface PageTitleProps {
  title: string;
  breadcrumb?: string;
}

export const PageTitle = ({ title, breadcrumb = "Home" }: PageTitleProps) => {
  return (
    <div className="w-full shadow bg-[url('/img/aboutus2.jpg')] w-[1320px] xl:h-[350px] h-[250px]  bg-cover justify-center items-center flex flex-col bg-center relative">
      <div className="absolute opacity-60 inset-0 bg-black"></div>
      <div className="relative z-10 flex justify-center items-center"></div>
      <div className="max-w-[1290px] container flex flex-col gap-6 justify-center items-center  relative">
        <h2 className="text-white text-6xl font-semibold text-center">
          {title}
        </h2>
        <p className="border bg-white py-1.5 px-4 rounded-lg flex gap-3.5">
          <Link
            to="/"
            className="text-neutral leading-7 mr-1 hover:text-primary transition-colors"
          >
            {breadcrumb}
          </Link>
          <span>/</span>
          <span>{title}</span>
        </p>
      </div>
    </div>
  );
};

// Backward compatibility export
export const Page = (props: PageTitleProps) => PageTitle(props);
