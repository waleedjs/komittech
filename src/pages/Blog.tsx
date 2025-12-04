import { Page } from "../components/page title.tsx";

export const Blog = () => {
  return (
    <div>
      <Page title="Blog" />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Our Blog</h1>
        <p className="text-lg text-center">
          Read our latest articles and insights.
        </p>
      </div>
    </div>
  );
};

export default Blog;
