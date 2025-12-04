import { Page } from "../../components/page title.tsx";

export const SeoServices = () => {
  return (
    <div>
      <Page title="SEO Services" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">SEO Services</h1>
        <p className="text-lg mb-6">
          Boost your website's visibility with our comprehensive SEO services.
          We help you rank higher on search engines and drive more organic
          traffic.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our SEO Services Include:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Keyword research and analysis</li>
              <li>On-page optimization</li>
              <li>Technical SEO audits</li>
              <li>Link building strategies</li>
              <li>Local SEO optimization</li>
              <li>SEO reporting and analytics</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Why Choose Our SEO Services?
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Proven track record of success</li>
            <li>White-hat SEO techniques</li>
            <li>Transparent reporting</li>
            <li>Ongoing optimization</li>
            <li>Competitive pricing</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
