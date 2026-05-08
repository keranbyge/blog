"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/blog-types";
import { BlogCard } from "@/components/BlogCard";
import { MotionDiv } from "@/components/Motion";

export function SearchableBlogGrid({ blogs }: { blogs: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const filteredBlogs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return blogs;
    return blogs.filter((blog) => blog.title.toLowerCase().includes(normalized));
  }, [blogs, query]);

  return (
    <section id="blogs" className="container-shell relative z-10 mt-24">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-300">Latest writing</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Explore the archive</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
            Search polished engineering essays, design notes, and platform stories from the Ossium team.
          </p>
        </div>
        <label className="glass search-glow flex h-12 w-full items-center gap-3 rounded-full px-4 md:w-80">
          <Search size={18} className="text-gray-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </label>
      </div>

      {filteredBlogs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog, index) => (
            <BlogCard key={blog.slug} blog={blog} index={index} />
          ))}
        </div>
      ) : (
        <MotionDiv
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass grid min-h-64 place-items-center rounded-3xl text-center"
        >
          <div>
            <p className="text-lg font-medium text-white">No articles found</p>
            <p className="mt-2 text-sm text-gray-400">Try another title or clear the search field.</p>
          </div>
        </MotionDiv>
      )}
    </section>
  );
}
