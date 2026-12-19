import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Essay {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  content: string;
}

const ESSAYS_DIR = path.join(process.cwd(), "src/content/essays");

export function getAllEssays(): Essay[] {
  if (!fs.existsSync(ESSAYS_DIR)) return [];
  const files = fs.readdirSync(ESSAYS_DIR).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));

  const essays = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(ESSAYS_DIR, filename), "utf-8");
    const { data, content } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? ""),
      readTime: String(data.readTime ?? "3 min read"),
      excerpt: String(data.excerpt ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      content: content.trim(),
    };
  });

  return essays.sort((a, b) => (a.date < b.date ? 1 : -1));
}
