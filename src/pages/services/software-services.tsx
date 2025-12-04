import { Page } from "../../components/page title.tsx";

export const SoftwareServices = () => {
  return (
    <div>
      <Page title="Software Services" />
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">Software Services</h1>
        <p className="text-lg mb-6">
          We provide comprehensive software development services to help your
          business grow with custom solutions tailored to your needs.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Our Software Services Include:
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Custom software development</li>
              <li>Web application development</li>
              <li>Mobile app development</li>
              <li>API development and integration</li>
              <li>Database design and management</li>
              <li>Software maintenance and support</li>
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Technologies We Use:</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>React, Angular, Vue.js</li>
            <li>Node.js, Python, Java</li>
            <li>React Native, Flutter</li>
            <li>MongoDB, PostgreSQL, MySQL</li>
            <li>AWS, Azure, Google Cloud</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
