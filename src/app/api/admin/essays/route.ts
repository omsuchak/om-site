import { NextResponse } from "next/server";
import matter from "gray-matter";
import { isAuthenticated } from "@/lib/adminAuth";
import {
  deleteRepoFile,
  listRepoDirectory,
  readRepoFile,
  writeRepoFile,
} from "@/lib/githubCms";
import type { Essay, EssayStatus } from "@/lib/essays";

const ESSAYS_DIR = "src/content/essays";

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const names = (await listRepoDirectory(ESSAYS_DIR)).filter(
      (n) => n.endsWith(".md") || n.endsWith(".mdx")
    );
    const essays: Essay[] = [];
    for (const name of names) {
      const file = await readRepoFile(`${ESSAYS_DIR}/${name}`);
      if (!file) continue;
      const slug = name.replace(/\.mdx?$/, "");
      const { data, content } = matter(file.content);
      const status: EssayStatus = data.status === "draft" ? "draft" : "published";
      essays.push({
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? ""),
        readTime: String(data.readTime ?? "3 min read"),
        excerpt: String(data.excerpt ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        status,
        content: content.trim(),
      });
    }
    essays.sort((a, b) => (a.date < b.date ? 1 : -1));
    return NextResponse.json({ essays });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load essays" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<Essay>;
    const slug = sanitizeSlug(body.slug || body.title || "");
    if (!slug) {
      return NextResponse.json({ error: "Title or slug is required" }, { status: 400 });
    }
    const status: EssayStatus = body.status === "draft" ? "draft" : "published";
    const date = (body.date || new Date().toISOString().slice(0, 10)).trim();
    const readTime = (body.readTime || "3 min read").trim();
    const tags = Array.isArray(body.tags)
      ? body.tags.map((t) => String(t).trim()).filter(Boolean)
      : [];

    const md = matter.stringify(`${(body.content || "").trim()}\n`, {
      title: (body.title || slug).trim(),
      date,
      readTime,
      excerpt: (body.excerpt || "").trim(),
      tags,
      status,
    });

    const result = await writeRepoFile(
      `${ESSAYS_DIR}/${slug}.md`,
      md,
      `${status === "draft" ? "Save draft" : "Publish"} essay "${body.title || slug}" via /admin`
    );
    return NextResponse.json({ ok: true, slug, mode: result.mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save essay" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(req.url);
    const slug = sanitizeSlug(searchParams.get("slug") || "");
    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }
    const result = await deleteRepoFile(
      `${ESSAYS_DIR}/${slug}.md`,
      `Delete essay "${slug}" via /admin`
    );
    return NextResponse.json({ ok: true, mode: result.mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete essay" },
      { status: 500 }
    );
  }
}
