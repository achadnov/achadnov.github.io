import { defineConfig } from 'astro/config';
import rehypeSlug from 'rehype-slug';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';

export default defineConfig({
  base: '/',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [
      rehypeSlug,
      rehypeKatex,
    ],
    remarkPlugins: [remarkMath, remarkGfm],
  },
});
