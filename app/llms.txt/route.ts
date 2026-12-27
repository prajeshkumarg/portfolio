import {
  site,
  hero,
  experiences,
  projects,
  skillGroups,
  education,
  writing,
} from '@/content';

/*
 * /llms.txt — a markdown map of this site for LLMs and AI agents, following the
 * llmstxt.org convention. Generated from content.ts so it never drifts from the
 * real portfolio data. Served as text/plain.
 */
export const dynamic = 'force-static';

function build(): string {
  const lines: string[] = [];

  lines.push('# Prajesh Kumar');
  lines.push('');
  lines.push(`> ${hero.bio}`);
  lines.push('');
  lines.push(
    'Software engineer focused on compilers, systems, and security. ' +
      'Currently an SDE intern at Amazon and an MSCS student at NYU Courant, ' +
      'looking for a 2027 SDE role on a compilers, systems, or security team.',
  );
  lines.push('');

  lines.push('## Links');
  lines.push(`- [Portfolio](${site.url})`);
  lines.push(`- [GitHub](${site.githubHref})`);
  lines.push(`- [LinkedIn](${site.linkedinHref})`);
  lines.push(`- [Blog](${site.url}${site.blogHref})`);
  lines.push(`- [Résumé](${site.url}${site.resumeHref})`);
  lines.push(`- Email: ${site.email}`);
  lines.push('');

  lines.push('## Experience');
  for (const e of experiences) {
    lines.push(`- **${e.role}, ${e.org}** (${e.meta})`);
    for (const p of e.points) lines.push(`  - ${p}`);
  }
  lines.push('');

  lines.push('## Projects');
  for (const p of projects) {
    const name = p.href ? `[${p.title}](${p.href})` : p.title;
    const stack = p.tags.length ? ` Stack: ${p.tags.join(', ')}.` : '';
    lines.push(`- ${name} — ${p.short}. ${p.body}${stack}`);
  }
  lines.push('');

  lines.push('## Skills');
  for (const g of skillGroups) {
    lines.push(`- **${g.label}**: ${g.items.join(', ')}`);
  }
  lines.push('');

  lines.push('## Education');
  for (const ed of education) {
    lines.push(`- **${ed.degree}**, ${ed.institution} (${ed.meta})`);
  }
  lines.push('');

  lines.push('## Writing');
  lines.push(`- [${writing.title}](${writing.href}) — ${writing.body}`);
  lines.push('');

  return lines.join('\n');
}

export function GET(): Response {
  return new Response(build(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
