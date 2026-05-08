import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog-types";
import { formatDate } from "@/lib/format";
import { MotionDiv } from "@/components/Motion";

export function FeaturedBlog({ blog }: { blog: BlogPost }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      whileHover={{ y: -8, rotateX: 1.5 }}
      className="card-3d group grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.15fr_0.85fr]"
    >
      <Link href={`/blog/${blog.slug}`} className="relative min-h-[280px] overflow-hidden lg:min-h-[430px]">
        <Image
          src={blog.image}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <div className="absolute left-10 top-10 h-36 w-36 rounded-full bg-blue-500/25 blur-3xl transition duration-700 group-hover:scale-150" />
      </Link>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <span className="w-fit rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
          Featured / {blog.category}
        </span>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{blog.title}</h2>
        <p className="mt-4 text-base leading-7 text-gray-300">{blog.description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-400">
          <span>{blog.author}</span>
          <span className="h-1 w-1 rounded-full bg-gray-600" />
          <span>{formatDate(blog.date)}</span>
          <span className="h-1 w-1 rounded-full bg-gray-600" />
          <span>{blog.readingTime}</span>
        </div>
        <Link
          href={`/blog/${blog.slug}`}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-blue-100"
        >
          Read more <ArrowRight size={16} />
        </Link>
      </div>
    </MotionDiv>
  );
}
