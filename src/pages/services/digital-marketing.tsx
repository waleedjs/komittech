import { Page } from "../../components/page title.tsx";

export const DigitalMarketing = () => {
  return (
    <div>
      <Page title="Digital Marketing Solutions" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Digital Marketing Solutions</h1>
        <p className="text-lg mb-6">
          Comprehensive digital marketing strategies to grow your online
          presence and achieve your business objectives across all digital
          channels.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our Marketing Services:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Social media marketing</li>
              <li>Content marketing</li>
              <li>Email marketing campaigns</li>
              <li>Influencer marketing</li>
              <li>Brand strategy development</li>
              <li>Marketing automation</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Marketing Analytics:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Campaign performance tracking</li>
              <li>ROI measurement</li>
              <li>Conversion optimization</li>
              <li>Audience insights</li>
              <li>Competitive analysis</li>
              <li>Monthly reporting</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
