import { Stack } from "@phosphor-icons/react";

export const Aboutcard = () => {
  return (
    <div className="w-full bg-black xl:py-16 py-10 flex justify-center">
      <div className="max-w-[1290px] w-full flex flex-col gap-5 md:gap-10 px-4">
        <div className="border border-grey w-[420px] h-[247px] flex p-8 gap-4">
          <div className="flex gap-10 flex-col">
            <Stack size={32} weight="light" className="text-neutral" />
            <h3 className="text-white">Perfect Solutions</h3>
            <p className="text-light-gray">
              We combine creativity with data-driven thinking to craft
              innovative and results-oriented solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
