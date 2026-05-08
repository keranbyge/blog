import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Linkedin, Twitter } from "lucide-react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { MotionDiv } from "@/components/Motion";
import { ReadingProgress } from "@/components/ReadingProgress";
import { getAllBlogs, getBlogBySlug } from "@/lib/blogs";
import { formatDate } from "@/lib/format";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogs().map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {};
  }

  return {
    title: blog.title,
    description: blog.description,
    authors: [{ name: blog.author }],
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: "article",
      publishedTime: blog.date,
      authors: [blog.author],
      images: [blog.image]
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.image]
    }
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  return (
    <>
      <ReadingProgress />
      <article className="container-shell relative z-10 py-10 sm:py-16">
        <Link
          href="/#blogs"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to blogs
        </Link>

        <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mx-auto max-w-4xl text-center">
            <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
              {blog.category}
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl">{blog.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">{blog.description}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
              <span>{blog.author}</span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} />
                {formatDate(blog.date)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} />
                {blog.readingTime}
              </span>
            </div>
          </div>

          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-soft">
            <Image src={blog.image} alt="" fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </div>
        </MotionDiv>

        <div className="mt-12 grid gap-10 lg:grid-cols-[220px_minmax(0,760px)_140px] lg:items-start lg:justify-center">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-gray-500">Contents</p>
              <nav className="space-y-3">
                {blog.headings.map((heading) => (
                  <a
                    key={heading.id}
                    href={`#${heading.id}`}
                    className={`block text-sm leading-5 text-gray-400 transition hover:text-white ${
                      heading.level === 3 ? "pl-4" : ""
                    }`}
                  >
                    {heading.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <MotionDiv
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="markdown-body prose prose-invert prose-lg max-w-none prose-headings:scroll-mt-28 prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-8 prose-p:text-gray-300 prose-a:text-blue-300 prose-strong:text-white prose-code:text-blue-100 prose-pre:text-sm prose-blockquote:border-blue-400/40 prose-blockquote:text-gray-300 prose-th:border-white/10 prose-td:border-white/10"
          >
            <MarkdownRenderer content={blog.content} />
          </MotionDiv>

          <aside className="lg:sticky lg:top-24">
            <div className="glass flex gap-3 rounded-2xl p-3 lg:flex-col">
              <Link href="#" aria-label="Share on X" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/[0.06]">
                <Twitter size={17} />
              </Link>
              <Link
                href="#"
                aria-label="Share on LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/[0.06]"
              >
                <Linkedin size={17} />
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
