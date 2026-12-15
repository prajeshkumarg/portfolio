import { collection, config, fields } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';

/*
 * Keystatic: the blog editor at /keystatic. It reads and writes the same
 * content/blog/<slug>/index.mdx files you can edit by hand.
 *
 * Storage: "local" (default) edits files on disk, for `npm run dev`. Set
 * NEXT_PUBLIC_KEYSTATIC_STORAGE=github (plus the GitHub app env vars Keystatic
 * asks for) to edit from anywhere, saving as commits. With local storage the
 * editor is disabled in production builds (see app/keystatic/layout.tsx).
 */
export const keystaticStorage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github'
    ? ({ kind: 'github', repo: 'prajeshkumarg/portfolio' } as const)
    : ({ kind: 'local' } as const);

/* Images saved from the editor land in public/blog/<slug>/ and are served at /blog/<slug>/... */
const images = { directory: 'public/blog', publicPath: '/blog/' };

export default config({
  storage: keystaticStorage,
  ui: { brand: { name: 'prajesh.tech' } },
  collections: {
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'content/blog/*/',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'publishedAt', 'draft'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
          slug: { label: 'URL slug', description: 'prajesh.tech/blog/<slug>' },
        }),
        summary: fields.text({
          label: 'Summary',
          description: 'One line, shown in the post list, RSS and link previews.',
          validation: { isRequired: true },
        }),
        publishedAt: fields.date({
          label: 'Publish date',
          description: 'A future date keeps the post hidden until that day.',
          defaultValue: { kind: 'today' },
          validation: { isRequired: true },
        }),
        updatedAt: fields.date({ label: 'Updated date (optional)' }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (props) => props.value,
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Drafts show in `npm run dev` but never on the live site.',
          defaultValue: true,
        }),
        cover: fields.image({ label: 'Cover image (optional)', ...images }),
        content: fields.mdx({
          label: 'Content',
          options: { image: images },
          components: {
            YouTube: block({
              label: 'YouTube video',
              schema: {
                id: fields.text({
                  label: 'Video ID',
                  description: 'The part after watch?v= in the URL',
                  validation: { length: { min: 1 } },
                }),
                start: fields.integer({ label: 'Start at (seconds)', defaultValue: 0 }),
              },
            }),
            ImageGrid: wrapper({
              label: 'Image grid',
              description: 'Puts the images inside it side by side.',
              schema: {},
            }),
          },
        }),
      },
    }),
  },
});
