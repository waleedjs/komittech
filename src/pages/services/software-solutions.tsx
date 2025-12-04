import { Page } from "../../components/page title.tsx";

export const SoftwareSolutions = () => {
  return (
    <div>
      <Page title="Software Solutions" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Software Solutions</h1>
        <p className="text-lg mb-6">
          Enterprise-grade software solutions designed to streamline your
          business operations and drive efficiency across all departments.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our Solutions Include:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Enterprise resource planning (ERP)</li>
              <li>Customer relationship management (CRM)</li>
              <li>Business intelligence tools</li>
              <li>Workflow automation</li>
              <li>Cloud migration services</li>
              <li>Legacy system modernization</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Solution Benefits:</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Increased productivity</li>
            <li>Cost reduction</li>
            <li>Improved decision making</li>
            <li>Enhanced scalability</li>
            <li>Better data security</li>
            <li>24/7 support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
