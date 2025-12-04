import { Page } from "../components/page title.tsx";

export const Contact = () => {
  return (
    <div>
      <Page title="Contact Us" />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Contact Us</h1>
        <p className="text-lg text-center">
          Get in touch with us for any inquiries.
        </p>
      </div>
    </div>
  );
};
