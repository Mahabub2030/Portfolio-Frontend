"use client";
import { Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IBlog } from "../../../types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";

const BlogCard = ({ blog }: { blog: IBlog }) => {
  return (
    <Link className="cursor-pointer group block" href={`/blog/${blog?.slug}`}>
      <Card className="h-full bg-card/70 backdrop-blur-md border-border/60 hover:border-cyan-500/40 shadow-sm hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden">
        <CardHeader className="p-0">
          <div className="relative h-56 w-full overflow-hidden">
            <Image
              src={blog?.thumbnail}
              alt={blog?.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardHeader>

        <CardContent className="p-5">
          <CardTitle className="text-xl md:text-2xl text-card-foreground font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
            {blog?.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground mb-4 line-clamp-2">
            {blog?.excerpt}
          </CardDescription>

          <div className="flex flex-wrap gap-2 mb-5">
            {blog?.tags?.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-foreground/80 text-xs rounded-full border border-border/70 bg-background/40"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="text-muted-foreground text-sm flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <p>
                By{" "}
                <span className="font-semibold text-foreground">
                  {blog?.author?.name}
                </span>
              </p>
              <p className="text-xs">
                {new Date(blog.createdAt).toLocaleDateString()}
              </p>
            </div>

            <p className="text-foreground/90 font-semibold flex items-center gap-1">
              <Eye className="size-4 text-cyan-500" />
              {blog?.views}
            </p>
          </div>
        </CardContent>

        <CardFooter className="px-5 pb-5 pt-0 flex justify-between items-center">
          <p className="text-muted-foreground group-hover:text-foreground text-sm group-hover:underline">
            Read More
          </p>

          {blog.isFeatured && (
            <span className="text-amber-400 font-semibold text-xs uppercase tracking-wider">
              Featured
            </span>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
};

export default BlogCard;
