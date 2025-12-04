import { Link } from "react-router-dom";
import { Page } from "../components/page title.tsx";

export default function Services() {
  return (
    <div>
      <Page title="Our Services" />
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            to="/our-services/seo"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">SEO Services</h2>
            <p>
              Boost your website's visibility and drive organic traffic with our
              expert SEO services.
            </p>
          </Link>
          <Link
            to="/our-services/software-services"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">Software Services</h2>
            <p>
              Custom software development solutions tailored to your business
              needs.
            </p>
          </Link>
          <Link
            to="/our-services/paid-advertising"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">Paid Advertising</h2>
            <p>
              Maximize your ROI with targeted paid advertising campaigns across
              all platforms.
            </p>
          </Link>
          <Link
            to="/our-services/web-design"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">
              Web Design & Development
            </h2>
            <p>
              Create stunning, user-friendly websites that convert visitors into
              customers.
            </p>
          </Link>
          <Link
            to="/our-services/digital-marketing"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">Digital Marketing</h2>
            <p>
              Comprehensive digital marketing strategies to grow your online
              presence.
            </p>
          </Link>
          <Link
            to="/our-services/software-solutions"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h2 className="text-2xl font-semibold mb-4">Software Solutions</h2>
            <p>
              Enterprise-grade software solutions to streamline your business
              operations.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
