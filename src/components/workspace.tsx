import { MapPin } from "@phosphor-icons/react";
import { Button } from "./Button";

export const Workspace = () => {
  return (
    <div className="w-full bg-bg-black justify-center items-center flex xl:py-16 py-10 md:p-20">
      <div className="max-w-[1290px] container flex flex-col md:flex-row">
        <div className="w-full md:w-[50%] flex flex-col gap-5 justify-start items-start">
          <h2 className="text-white font-bold text-4xl leading-tight">
            Our Modern Workspace
          </h2>
          <p className="text-light-gray text-md">
            Where creativity meets strategy. Our collaborative environment
            fosters innovation and drives results for our clients.
          </p>

          <div className="flex flex-col ">
            <div className="flex items-center gap-6 text-white ">
              <MapPin size={32} weight="bold" color="white" />
              <div className="flex flex-col gap-4 py-5">
                <span className="text-white">Visit Our Canada Office</span>
                <span className="text-light-gray text-sm">
                  1504 95 Thorncliffe Park Drive East York Ontario Canada
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6 text-white ">
              <MapPin size={32} weight="bold" color="white" />
              <div className="flex flex-col gap-4 py-5">
                <span className="text-white">Visit Our Pakistan Office</span>
                <span className="text-light-gray text-sm">
                  Office #1, Third Floor, Corporate 5 by Maaksons, Civic Center,
                  Gulberg Green
                </span>
              </div>
            </div>
            <div className="mt-8">
              <Button variant="primary">Schedule A Meeting</Button>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}

        <div className="w-full md:w-[50%] flex justify-center items-center pt-10 md:pt-0">
          <div className=" overflow-hidden rounded-2xl2xl">
            <img
              src="/img/meeting.jpg"
              alt=""
              className="w-full h-[300px] md:h-[450px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
