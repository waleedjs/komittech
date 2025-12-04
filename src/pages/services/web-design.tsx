import { Page } from "../../components/page title.tsx";

export const WebDesign = () => {
  return (
    <div>
      <Page title="Web Design & Development" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Web Design & Development</h1>
        <p className="text-lg mb-6">
          Create stunning, user-friendly websites that convert visitors into
          customers. Our design and development services cover everything from
          concept to launch.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our Web Services Include:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Responsive web design</li>
              <li>E-commerce development</li>
              <li>CMS development</li>
              <li>UI/UX design</li>
              <li>Website maintenance</li>
              <li>Performance optimization</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Design Process:</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Discovery and planning</li>
            <li>Wireframing and prototyping</li>
            <li>Visual design</li>
            <li>Development and testing</li>
            <li>Launch and support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
