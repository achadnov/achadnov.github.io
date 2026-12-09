import { defineConfig } from 'astro/config';
import rehypeSlug from 'rehype-slug';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';

// Оборачивает каждое изображение в статье ссылкой на полный файл:
// по клику картинка открывается в новой вкладке в исходном размере.
// href здесь временный: настоящий адрес выставляет скрипт на странице статьи
// (src/pages/zametki/[slug].astro), потому что Astro заменяет src картинки уже после плагинов.
function rehypeImageLinks() {
  const wrap = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'img' && node.tagName !== 'a') {
        return {
          type: 'element',
          tagName: 'a',
          properties: { href: child.properties.src, target: '_blank', rel: 'noopener', className: ['article-image-link'] },
          children: [child],
        };
      }
      wrap(child);
      return child;
    });
  };
  return (tree) => wrap(tree);
}

export default defineConfig({
  site: 'http://northwestmarxists.ru',
  base: '/',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [
      rehypeSlug,
      rehypeKatex,
      rehypeImageLinks,
    ],
    remarkPlugins: [remarkMath, remarkGfm],
  },
});
