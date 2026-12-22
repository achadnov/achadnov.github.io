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

// Только для показа: frontmatter и даты статей не меняются.
export function formatDate(date: Date, style: 'long' | 'numeric' | 'dayMonth' = 'long') {
  const options: Intl.DateTimeFormatOptions =
    style === 'numeric' ? { day: '2-digit', month: '2-digit', year: 'numeric' }
    : style === 'dayMonth' ? { day: 'numeric', month: 'long' }
    : { day: 'numeric', month: 'long', year: 'numeric' };
  return date.toLocaleDateString('ru-RU', { ...options, timeZone: 'UTC' });
}

// «Серия N: Название. Часть M: Подзаголовок» → три уровня. Иначе заголовок выводится целиком.
export function splitTitle(title: string) {
  const match = title.match(/^([^:]+\d):\s+(.+?)\s+(Часть \d+:\s*.+)$/);
  return match
    ? { series: match[1], main: match[2], part: match[3] }
    : { series: '', main: title, part: '' };
}
