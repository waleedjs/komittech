import { Button } from "./Button";
import { Check, Sparkle } from "@phosphor-icons/react";

export const AboutUs = () => {
  return (
    <div className="w-full bg-primary-light xl:py-16 py-10 flex justify-center items-center">
      <div className="mx-auto max-w-[1290px] flex flex-col md:flex-row gap-14 relative">
        {/* LEFT IMAGES */}
        <div className="w-full md:w-[50%] flex flex-col gap-6 relative">
          <div className="relative">
            <img
              src="/img/aboutus1.jpg"
              alt=""
              className="w-[260px] md:w-[440px] h-80 md:h-[520px] rounded-3xl object-cover border-10 border-neutral "
            />

            <img
              src="/img/aboutus2.jpg"
              alt=""
              className="w-[220px] md:w-[420px] h-[170px] md:h-[300px] rounded-3xl object-cover border-10 border-white absolute left-40 md:left-56 bottom-0 md:-bottom-12 shadow-xl"
            />

            {/* CIRCLE ROTATE TEXT */}
            <div className="absolute top-[230px] md:top-[380px] left-1/2 -translate-x-1/2">
              <div className="w-[230px] h-[230px] rounded-full border-26 border-neutral bg-neutral/20"></div>

              <svg
                className="absolute top-0 left-0 w-[23s0px] h-[200px] animate-[spin_20s_linear_infinite]"
                viewBox="0 0 230 230"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 115,115 m -89,0 a 89,89 0 1,1 178,0 a 89,89 0 1,1 -178,0"
                  />
                </defs>
                <text
                  fontSize="16"
                  fill="white"
                  fontWeight="500"
                  letterSpacing="1"
                >
                  <textPath href="#circlePath">
                    15+ YEARS OF EXPERIENCE
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* RIGHT TEXT SECTION */}
        <div className="flex flex-col gap-6 justify-start items-start w-full md:w-[50%] text-white">
          <Button variant="piles">
            <Sparkle size={20} weight="thin" />{" "}
            <p className="text-[13px]">About Us</p>
          </Button>

          <h1 className="font-bold text-4xl leading-snug">
            Your Journey to Digital Excellence Starts Here
          </h1>

          <p className="text-light-gray max-w-[550px]">
            At Kommit, we use customized plans to enable companies to expand and
            compete in the digital terrain. Whether paid advertising, social
            media, or SEO, we mix analytics with creative ideas to provide
            measurable influence.
          </p>

          {[
            "Designed around your objectives rather than templates.",
            "Everything is tailored to fit from concept to release.",
            "Analytics, rather than speculation, informs decisions.",
            "Techniques appropriate for your company size.",
          ].map((item, i) => (
            <p key={i} className="flex items-center gap-3 text-white">
              <span className="bg-neutral rounded-full p-1">
                <Check size={12} color="black" />
              </span>
              {item}
            </p>
          ))}

          <Button variant="primary">Explore Our Journey</Button>
        </div>
      </div>
    </div>
  );
};
