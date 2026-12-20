import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { readRepoFile, writeRepoFile } from "@/lib/githubCms";
import type { MediaListSection } from "@/content/lists";

const LISTS_PATH = "src/content/lists.json";

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const file = await readRepoFile(LISTS_PATH);
    const sections = file ? (JSON.parse(file.content) as MediaListSection[]) : [];
    return NextResponse.json({ sections });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load lists" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { sections?: MediaListSection[] };
    if (!Array.isArray(body.sections)) {
      return NextResponse.json({ error: "Invalid sections payload" }, { status: 400 });
    }
    const serialized = `${JSON.stringify(body.sections, null, 2)}\n`;
    const result = await writeRepoFile(
      LISTS_PATH,
      serialized,
      "Update Favorite Media lists via /admin"
    );
    return NextResponse.json({ ok: true, mode: result.mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save lists" },
      { status: 500 }
    );
  }
}
