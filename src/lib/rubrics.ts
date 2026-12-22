import { getCollection } from 'astro:content';

// Описания и адреса известных рубрик. Адреса сохраняются прежними.
// Рубрика без описания и без своего адреса получает адрес по транслитерации названия.
export const KNOWN_RUBRICS: Record<string, { slug: string; description: string; short: string }> = {
  'Политическая экономия': {
    slug: 'politicaleconomy',
    short: 'Заметки по трудовой теории стоимости. Сейчас это кружковые заметки, наше "уяснение вопросов самим себе',
    description: '',
  },
  'Публицистика': {
    slug: 'public',
    short: 'Заметки по работе вообще',
    description: '',
  }//,
//  'Философия': {
//    slug: 'philosophy',
//    short: 'Философские исследования',
//    description: 'Философские эссе, комментарии к классикам, размышления о методах познания и основаниях гуманитарных наук.',
//  },
//  'История': {
//    slug: 'history',
//    short: 'История и исторический материализм',
//    description: 'Исторические очерки, биографии мыслителей, анализ исторических процессов через призму идей.',
//  },
//  'Методология': {
//    slug: 'methodology',
//    short: 'Методы исследования',
//    description: 'Заметки о научных методах, принципах анализа и подходах к исследованию социальных явлений.',
//  },
};

const RU_TO_LAT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

export function rubricSlug(name: string): string {
  const known = KNOWN_RUBRICS[name];
  if (known) return known.slug;
  const latin = name
    .toLowerCase()
    .split('')
    .map((ch) => RU_TO_LAT[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return latin || 'rubric';
}

// Все рубрики: известные + те, что встречаются в метаданных опубликованных статей.
export async function getRubrics() {
  const articles = (await getCollection('articles')).filter((a) => !a.data.draft);
  const names = [...new Set([...Object.keys(KNOWN_RUBRICS), ...articles.map((a) => a.data.category)])];
  return names.map((name) => ({
    name,
    slug: rubricSlug(name),
    description: KNOWN_RUBRICS[name]?.description ?? '',
    articles: articles
      .filter((a) => a.data.category === name)
      .sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
  }));
}
