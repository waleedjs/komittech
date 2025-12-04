import { Page } from "../../components/page title.tsx";

export const PaidAdvertising = () => {
  return (
    <div>
      <Page title="Paid Digital Advertising" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Paid Digital Advertising</h1>
        <p className="text-lg mb-6">
          Maximize your reach and ROI with our expert paid advertising services.
          We create and manage campaigns across all major platforms.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our Advertising Services:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Google Ads management</li>
              <li>Facebook & Instagram ads</li>
              <li>LinkedIn advertising</li>
              <li>YouTube advertising</li>
              <li>Display network campaigns</li>
              <li>Retargeting campaigns</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Campaign Management Includes:
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Audience targeting</li>
            <li>Creative development</li>
            <li>Bid optimization</li>
            <li>Performance monitoring</li>
            <li>A/B testing</li>
            <li>Monthly reporting</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
