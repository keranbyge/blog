import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { BlogFrontmatter, BlogPost } from "@/lib/blog-types";

const contentDirectory = path.join(process.cwd(), "content");

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getReadingTime(content: string) {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}

function getHeadings(content: string) {
  return Array.from(content.matchAll(/^(#{2,3})\s+(.+)$/gm)).map((match) => ({
    id: slugify(match[2]),
    text: match[2].replace(/[#*_`]/g, ""),
    level: match[1].length
  }));
}

function assertFrontmatter(data: Record<string, unknown>, slug: string): BlogFrontmatter {
  const required = ["title", "description", "date", "author", "category", "image"] as const;

  for (const key of required) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`Missing "${key}" in content/${slug}.md`);
    }
  }

  return data as BlogFrontmatter;
}

export function getAllBlogs(): BlogPost[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  return fs
    .readdirSync(contentDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const fullPath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      const frontmatter = assertFrontmatter(data, slug);

      return {
        ...frontmatter,
        slug,
        content,
        readingTime: getReadingTime(content),
        headings: getHeadings(content)
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogBySlug(slug: string) {
  return getAllBlogs().find((post) => post.slug === slug);
}
