import { Metadata } from "next";
import { BlogCatalog } from "../../../components/modules/Blogs/BlogCatalog";
import { getAllBlogs } from "../../../services/blogServices";

export const metadata: Metadata = {
  title: "Mahabub - Blog | Web Development Articles",
  description:
    "Read Mahabub's blogs on web development, React, Next.js, JavaScript tips, and professional insights.",
};

const BlogPage = async () => {
  const { data: blogData } = await getAllBlogs();
  return (
    <div className="py-12 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
      <h1 className="text-2xl md:text-3xl font-semibold text-center mb-2">
        My Blogs
      </h1>
      <div className="flex justify-center mb-8">
        <div className="flex flex-col gap-1">
          <div className="w-24 h-[3px] bg-cyan-500 rounded-full ml-8"></div>
          <div className="w-16 h-[3px] bg-purple-500 rounded-full ml-16"></div>
        </div>
      </div>
      <BlogCatalog blogs={blogData ?? []} />
    </div>
  );
};

export default BlogPage;
