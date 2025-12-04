import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/home";
import { about as About } from "./pages/about";
import { Contact } from "./pages/contact";
import { Blog } from "./pages/Blog";
import { ApplyOfCourses } from "./pages/Apply of courses";
import Services from "./pages/services";
import { SeoServices } from "./pages/services/seo-services";
import { SoftwareServices } from "./pages/services/software-services";
import { PaidAdvertising } from "./pages/services/paid-advertising";
import { WebDesign } from "./pages/services/web-design";
import { DigitalMarketing } from "./pages/services/digital-marketing";
import { SoftwareSolutions } from "./pages/services/software-solutions";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/apply-for-course" element={<ApplyOfCourses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/our-services/seo" element={<SeoServices />} />
        <Route
          path="/our-services/software-services"
          element={<SoftwareServices />}
        />
        <Route
          path="/our-services/paid-advertising"
          element={<PaidAdvertising />}
        />
        <Route path="/our-services/web-design" element={<WebDesign />} />
        <Route
          path="/our-services/digital-marketing"
          element={<DigitalMarketing />}
        />
        <Route
          path="/our-services/software-solutions"
          element={<SoftwareSolutions />}
        />
        <Route path="/contact-us" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
