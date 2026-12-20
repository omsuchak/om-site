import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { writeRepoFile } from "@/lib/githubCms";

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export async function PUT(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    let formData: FormData;
    try {
      formData = await req.formData();
    } catch {
      return NextResponse.json({ error: "Expected multipart form data" }, { status: 400 });
    }

    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "A PDF file is required" }, { status: 400 });
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json({ error: "PDF must be 4 MB or smaller" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return NextResponse.json({ error: "File must start with %PDF-" }, { status: 400 });
    }

    const result = await writeRepoFile(
      "public/resume.pdf",
      buffer,
      "Update resume via /admin"
    );
    return NextResponse.json({ ok: true, mode: result.mode });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to upload resume" },
      { status: 500 }
    );
  }
}
