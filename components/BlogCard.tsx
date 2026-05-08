import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog-types";
import { formatDate } from "@/lib/format";
import { MotionArticle } from "@/components/Motion";

type BlogCardProps = {
  blog: BlogPost;
  index?: number;
};

export function BlogCard({ blog, index = 0 }: BlogCardProps) {
  return (
    <MotionArticle
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -12, rotateX: 4, rotateY: -4, scale: 1.015 }}
      className="card-3d group glass overflow-hidden rounded-3xl"
    >
      <Link href={`/blog/${blog.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden bg-white/[0.03]">
          <Image
            src={blog.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-24 translate-y-[-60%] bg-white/25 blur-2xl transition duration-700 group-hover:translate-y-[70%]" />
          <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/45 px-3 py-1 text-xs font-medium text-blue-100 backdrop-blur-xl">
            {blog.category}
          </span>
        </div>
        <div className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-gray-400">
            <span>{formatDate(blog.date)}</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} />
              {blog.readingTime}
            </span>
          </div>
          <h3 className="text-xl font-semibold leading-tight text-white transition group-hover:text-blue-100">
            {blog.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">{blog.description}</p>
          <div className="mt-6 flex items-center justify-between text-sm">
            <span className="text-gray-300">{blog.author}</span>
            <span className="inline-flex items-center gap-1 text-blue-300 transition group-hover:translate-x-1">
              Read <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </MotionArticle>
  );
}
