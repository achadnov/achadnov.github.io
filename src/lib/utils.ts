export interface ArticleMeta {
  title: string;
  date: string;
  category: string;
  description: string;
  tags?: string[];
}

/** Parse frontmatter from a Markdown file */
export function parseFrontmatter(fileValue: string) {
  const frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
  const match = frontmatterRegex.exec(fileValue);
  if (!match) return { data: {}, content: fileValue };
  const frontmatter = match[1];
  const data: Record<string, unknown> = {};

  const lines = frontmatter.split('\n');
  for (const line of lines) {
    const keyIndex = line.indexOf(':');
    if (keyIndex === -1) continue;
    const key = line.substring(0, keyIndex).trim();
    let value = line.substring(keyIndex + 1).trim();

    // Remove surrounding quotes
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else if (value.startsWith('[') && value.endsWith(']')) {
      try {
        value = JSON.parse(value);
      } catch { /* ignore */ }
    }

    data[key] = value;
  }
  return { data, content: fileValue.substring(match.index + match[0].length) };
}

export type NormalizeEntry<T> = T & { slug: string };

/** Read all files matching glob and parse frontmatter — uses raw() API. */
export async function loadArticlesFromDir<
  T extends Record<string, unknown>,
>(globPattern: string): Promise<Map<string, {
  fileRef: string;
  id: string;
  slug: string;
  render: () => Promise<Record<string, unknown>>;
  AstroparseResult?: Record<string, string>;
  AstroGlobSourceFile: string;
} & T>> {
  return new Map(); // placeholder
}
