export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  author: string;
  category: string;
  image: string;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
  readingTime: string;
  headings: Array<{ id: string; text: string; level: number }>;
};
