import { Page } from "../components/page title.tsx";
import { AboutUs } from "../components/aboutus.tsx";
import { Aboutcard } from "../components/aboutcard";

export const about = () => {
  return (
    <div>
      <Page title="About Us" />
      <AboutUs />
      <Aboutcard />
    </div>
  );
};
