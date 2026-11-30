import fs from "fs";
import path from "path";

const postsDir = path.join(process.cwd(), "content/blog");

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  content: string;
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Parser mínimo de frontmatter YAML delimitado por `---`.
 * Cubre lo que usan los posts del blog: claves escalares y listas en línea.
 */
export function parseFrontmatter(raw: string): {
  data: Record<string, string | string[]>;
  content: string;
} {
  const match = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw);
  if (!match) return { data: {}, content: raw };

  const data: Record<string, string | string[]> = {};

  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf(":");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const rawValue = trimmed.slice(separator + 1).trim();
    if (!key) continue;

    if (rawValue.startsWith("[") && rawValue.endsWith("]")) {
      data[key] = rawValue
        .slice(1, -1)
        .split(",")
        .map((item) => unquote(item))
        .filter((item) => item.length > 0);
    } else {
      data[key] = unquote(rawValue);
    }
  }

  return { data, content: raw.slice(match[0].length) };
}

function toPost(slug: string, raw: string): Post {
  const { data, content } = parseFrontmatter(raw);
  const tags = Array.isArray(data.tags) ? data.tags : [];

  return {
    slug,
    title: typeof data.title === "string" && data.title ? data.title : "Sin título",
    date: typeof data.date === "string" ? data.date : "",
    excerpt:
      typeof data.excerpt === "string" && data.excerpt ? data.excerpt : content.slice(0, 150),
    tags,
    content,
  };
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDir)) return [];

  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"));

  return files
    .map((file) => toPost(file.replace(/\.md$/, ""), fs.readFileSync(path.join(postsDir, file), "utf-8")))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  return toPost(slug, fs.readFileSync(filePath, "utf-8"));
}
