import { Button } from "./Button";
import { Sparkle, SealCheck } from "@phosphor-icons/react";

const WhyChoiceItem = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="flex relative items-start pb-10">
    {/* Vertical line and dot */}

    <div className="h-full absolute left-[15px] top-3 bottom-0 z-0 border-l-2 border-dotted border-[#7EADFA]"></div>
    <div className="w-8 h-8 rounded-full bg-neutral z-10 p-1.5  mr-4 mt-3 flex justify-center items-center">
      <SealCheck size={32} weight="light" color="white" />
    </div>

    <div className="flex flex-col p-2">
      <h3 className="text-white font-semibold text-[18px] mb-2">{title}</h3>
      <p className="text-gray-300 text-[15px]">{description}</p>
    </div>
  </div>
);

export const WhyChoiceUs = () => {
  const choiceData = [
    {
      title: "Purpose-Built Solutions",
      description:
        "We delve deeply into your company's needs to create innovative and engineered solutions for actual problems and propel expansion.",
    },
    {
      title: "Skilled & Adaptive Team",
      description:
        "Our experts keep ahead of digital trends by adding creativity and knowledge to every campaign, platform, and pixel.",
    },
    {
      title: "Growth-Focused Results",
      description:
        "We are not interested in vanity numbers. We concentrate on important KPIs—conversions, engagement, or ROI—to show real business impact.",
    },
    {
      title: "Partnership First",
      description:
        "We don't just work for you—we work with you. From onboarding to optimization, we support your vision and scale next to you.",
    },
  ];

  return (
    <div className="w-full bg-primary-light justify-center items-center flex xl:py-16 py-10">
      {" "}
      <div className="max-w-[1290px] container flex flex-col md:flex-row gap-14">
        <div className="w-full md:w-[50%] flex flex-col gap-6 justify-start items-start">
          <Button variant="piles">
            {" "}
            <Sparkle size={20} weight="thin" />
            <p className="text-[13px]"> Why Kommit Is The Smart Choice</p>
          </Button>
          <h2 className="text-white font-bold text-4xl leading-tight">
            {" "}
            Why Our Clients Choose Us
          </h2>

          <div className="mt-4">
            {choiceData.map((item, index) => (
              <div key={index}>
                {index < choiceData.length - 1 ? (
                  <WhyChoiceItem
                    title={item.title}
                    description={item.description}
                  />
                ) : (
                  <div className="flex relative items-start pb-0">
                    <div className="w-8 h-8 rounded-full bg-neutral p-1.5 z-10 mr-4 mt-3 flex justify-center items-center">
                      <SealCheck size={32} weight="light" color="white" />
                    </div>
                    <div className="flex flex-col p-2">
                      <h3 className="text-white font-semibold  text-[18px] gap-2">
                        {item.title}
                      </h3>
                      <p className="text-light-gray text-[15px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE SECTION */}

        <div className="w-full md:w-[50%] flex justify-center items-center pt-10 md:pt-20">
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img
              src="/img/choice.jpg"
              alt="Team discussing data on a monitor"
              className="w-full h-[300px] md:h-[450px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
