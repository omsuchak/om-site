import fs from "fs";
import path from "path";

const REPO_OWNER = process.env.GITHUB_REPO_OWNER || "omsuchak";
const REPO_NAME = process.env.GITHUB_REPO_NAME || "om-site";
const REPO_BRANCH = process.env.GITHUB_REPO_BRANCH || "main";

function getGitHubToken(): string | null {
  return process.env.GITHUB_TOKEN?.trim() || null;
}

interface GitHubFileResponse {
  sha: string;
  content: string;
  encoding: string;
}

async function githubFetch(apiPath: string, init?: RequestInit) {
  const token = getGitHubToken();
  if (!token) throw new Error("GITHUB_TOKEN is not configured.");
  return fetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/${apiPath}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "om-site-admin",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
}

export async function readRepoFile(repoRelativePath: string): Promise<{ content: string; sha?: string } | null> {
  const token = getGitHubToken();
  if (token) {
    const res = await githubFetch(`contents/${repoRelativePath}?ref=${REPO_BRANCH}`);
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`GitHub read failed (${res.status}): ${await res.text()}`);
    }
    const data = (await res.json()) as GitHubFileResponse;
    return {
      content: Buffer.from(data.content, "base64").toString("utf-8"),
      sha: data.sha,
    };
  }

  const localPath = path.join(process.cwd(), repoRelativePath);
  if (!fs.existsSync(localPath)) return null;
  return { content: fs.readFileSync(localPath, "utf-8") };
}

export async function listRepoDirectory(repoRelativeDir: string): Promise<string[]> {
  const token = getGitHubToken();
  if (token) {
    const res = await githubFetch(`contents/${repoRelativeDir}?ref=${REPO_BRANCH}`);
    if (res.status === 404) return [];
    if (!res.ok) {
      throw new Error(`GitHub dir list failed (${res.status}): ${await res.text()}`);
    }
    const items = (await res.json()) as Array<{ name: string; type: string }>;
    return items.filter((item) => item.type === "file").map((item) => item.name);
  }

  const localDir = path.join(process.cwd(), repoRelativeDir);
  if (!fs.existsSync(localDir)) return [];
  return fs.readdirSync(localDir);
}

// The object media type returns the sha for files over 1 MB, which the default JSON type rejects.
async function getRepoFileSha(repoRelativePath: string): Promise<string | undefined> {
  const res = await githubFetch(`contents/${repoRelativePath}?ref=${REPO_BRANCH}`, {
    headers: { Accept: "application/vnd.github.object" },
  });
  if (res.status === 404) return undefined;
  if (!res.ok) {
    throw new Error(`GitHub read failed (${res.status}): ${await res.text()}`);
  }
  return ((await res.json()) as { sha: string }).sha;
}

export async function writeRepoFile(
  repoRelativePath: string,
  content: string | Buffer,
  commitMessage: string
): Promise<{ mode: "github" | "local" }> {
  const token = getGitHubToken();
  if (token) {
    const existingSha = await getRepoFileSha(repoRelativePath);
    const res = await githubFetch(`contents/${repoRelativePath}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: commitMessage,
        content: Buffer.isBuffer(content)
          ? content.toString("base64")
          : Buffer.from(content, "utf-8").toString("base64"),
        branch: REPO_BRANCH,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });
    if (!res.ok) {
      throw new Error(`GitHub write failed (${res.status}): ${await res.text()}`);
    }
    return { mode: "github" };
  }

  const localPath = path.join(process.cwd(), repoRelativePath);
  fs.mkdirSync(path.dirname(localPath), { recursive: true });
  fs.writeFileSync(localPath, content);
  return { mode: "local" };
}

export async function deleteRepoFile(
  repoRelativePath: string,
  commitMessage: string
): Promise<{ mode: "github" | "local" }> {
  const token = getGitHubToken();
  if (token) {
    const existingSha = await getRepoFileSha(repoRelativePath);
    if (!existingSha) return { mode: "github" };
    const res = await githubFetch(`contents/${repoRelativePath}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: commitMessage,
        sha: existingSha,
        branch: REPO_BRANCH,
      }),
    });
    if (!res.ok) {
      throw new Error(`GitHub delete failed (${res.status}): ${await res.text()}`);
    }
    return { mode: "github" };
  }

  const localPath = path.join(process.cwd(), repoRelativePath);
  if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
  return { mode: "local" };
}
