import { notFound } from "next/navigation";
import BlogDetailsCard from "../../../../components/modules/Blogs/BlogDetailsCard";
import { getAllBlogs, getBlogBySlug } from "../../../../services/blogServices";
import { IBlog } from "../../../../types";

export const generateStaticParams = async () => {
  const { data: blogs } = await getAllBlogs();
  return (blogs || []).map((blog: IBlog) => ({
    blogSlug: blog.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) => {
  const { blogSlug } = await params;
  const { data: blog } = await getBlogBySlug(blogSlug);
  return {
    title: blog?.title || "Blog Details",
    description: blog?.excerpt || blog?.content || "Read blog article",
  };
};

const BlogDetailsPage = async ({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) => {
  const { blogSlug } = await params;
  const { data: blogData } = await getBlogBySlug(blogSlug);

  if (!blogData) {
    notFound();
  }

  return (
    <div>
      <BlogDetailsCard blog={blogData} />
    </div>
  );
};

export default BlogDetailsPage;
