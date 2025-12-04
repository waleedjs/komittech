import { useState } from "react";
import { Button } from "./Button";

export const Main = () => {
  const [mouseX, setMouseX] = useState(0);

  return (
    <main
      className="w-full shadow bg-[url('/img/bg.png')] bg-cover justify-center items-center flex flex-col bg-center bg-fixed xl:h-[635px] xl:p-0 p-3 h-[500px] relative"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const rawMouseX =
          ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 50;
        setMouseX(Math.max(-50, Math.min(50, rawMouseX)));
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/img/hero-overlay.png')",
          backgroundSize: "103% 100%",
          backgroundPosition: `${50 + mouseX}% center`,
          backgroundRepeat: "no-repeat",
          opacity: 0.8,
        }}
      ></div>
      <div className="container mx-auto max-w-[750px] flex flex-col items-center justify-center relative z-10 gap-8">
        <h1 className="text-white xl:text-6 text-4xl font-bold text-center justify-center items-center flex xl:leading-[75px] leading-12">
          Software Development & Digital Marketing Agency
        </h1>
        <p className="text-light-gray font-normal leading-7  flex text-center ">
          Attract full-services software development and engage more customers
          with an effective marketing strategy from the best digital marketing
          agency
        </p>
        <div className="flex gap-4">
          <Button variant="primary">Getting Started</Button>
          <Button variant="neutral">Our Services</Button>
        </div>
      </div>
    </main>
  );
};
