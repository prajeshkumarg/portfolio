import { ImageResponse } from 'next/og';
import { formatDate, getAllPosts, getPost } from '@/lib/blog';

export const alt = 'Blog post by Prajesh Kumar';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

/* Per-post share card in the site's palette: ground #0d1412, bone #e8e6dc,
   muted #94a09a, jade #9fc7b8. Literal values are intentional — the OG image
   runtime has no access to the site's CSS tokens. */
export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  const title = post?.title ?? 'Writing';
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0d1412',
          color: '#e8e6dc',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#9fc7b8' }}>prajesh.tech/blog</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: title.length > 40 ? 76 : 96, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {title}
          </div>
          {post ? (
            <div style={{ fontSize: 32, color: '#94a09a', marginTop: 28, maxWidth: 980 }}>{post.summary}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#94a09a' }}>
          <span>Prajesh Kumar</span>
          <span>{post ? formatDate(post.publishedAt) : ''}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
