import { Main as Hero } from "../components/hero";
import { TextCard } from "../components/textcard";
import { AboutUs } from "../components/aboutus";
import { Services } from "../components/service";
import { WhyChoiceUs } from "../components/whychoiceus";
import { Projects } from "../components/projects";
import { Blog } from "../components/blog";
import { Workspace } from "../components/workspace";

export const Home = () => {
  return (
    <div>
      <Hero />
      <AboutUs />
      <Services />
      <WhyChoiceUs />
      <Projects />
      <TextCard />
      <Blog />
      <Workspace />
    </div>
  );
};
