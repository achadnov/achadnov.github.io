import { defineConfig } from 'astro/config';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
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
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'wrap',
          content: {
            type: 'text',
            value: '#',
          },
          headingProperties: { class: 'heading-link' },
          props: { class: 'heading-anchor', ariaLabel: 'Permalink' },
        },
      ],
      rehypeKatex,
    ],
    remarkPlugins: [remarkMath, remarkGfm],
  },
});
