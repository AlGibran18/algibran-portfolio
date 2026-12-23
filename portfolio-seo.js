import { profile, projects, reviews, experiences, skillGroups } from './src/data/portfolio.js';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function productionUrl(env) {
  const value = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VITE_VERCEL_PROJECT_PRODUCTION_URL || (env.NETLIFY === 'true' ? env.URL : '');
  if (!value) return null;
  const url = new URL(value.includes('://') ? value : 'https://' + value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be a public HTTP(S) origin without a path, credentials, query, or hash.');
  }
  return url.origin + '/';
}

function staticPortfolio() {
  const text = escapeHtml;
  const renderProjects = items => items.map(project =>
    '<article><h3>' + text(project.title) + '</h3><p>' + text(project.description) +
    '</p><p><strong>Role:</strong> ' + text(project.role) + '</p><a href="' +
    text(project.href) + '">View repository</a></article>').join('');
  return '<main class="static-portfolio"><header><p>Mochammad Fani Al Gibran · Personal portfolio</p>' +
    '<h1>Mochammad Fani Al Gibran — AI / ML Engineering Portfolio</h1><p>' + text(profile.headline) +
    '</p><p>' + text(profile.availability) + '</p><nav aria-label="Portfolio sections">' +
    '<a href="#about">About</a> · <a href="#experience">Experience</a> · <a href="#tech-stack">Tech stack</a> · <a href="#work">Selected work</a> · <a href="#contact">Contact</a></nav></header>' +
    '<section id="about"><h2>About Gibran</h2><p>' + text(profile.about) + '</p>' +
    profile.focus.map(item => '<article><h3>' + text(item.title) + '</h3><p>' + text(item.description) + '</p></article>').join('') + '</section>' +
    '<section id="experience"><h2>Education &amp; experience</h2>' +
    experiences.map(item => '<article><h3>' + text(item.title) + '</h3><p>' + text(item.organization) + '</p><p>' + text(item.description) + '</p></article>').join('') + '</section>' +
    '<section id="tech-stack"><h2>Technology stack</h2>' +
    skillGroups.map(group => '<article><h3>' + text(group.label) + '</h3><p>' + text(group.skills.join(', ')) + '</p></article>').join('') + '</section>' +
    '<section id="work"><h2>Selected projects</h2>' + renderProjects(projects) + '<h2>Technical review</h2>' + renderProjects(reviews) + '</section>' +
    '<section id="contact"><h2>Contact</h2><p><a href="mailto:' + text(profile.email) + '">' + text(profile.email) + '</a> · <a href="' + text(profile.instagram) + '">' + text(profile.instagramHandle) + '</a> · <a href="' + text(profile.linkedin) + '">LinkedIn</a> · <a href="' + text(profile.github) + '">GitHub</a></p></section></main>';
}

export function portfolioSeo(env = process.env) {
  const siteUrl = productionUrl(env);
  const preview = ['preview', 'development'].includes(env.VERCEL_ENV || env.VITE_VERCEL_ENV) ||
    (env.NETLIFY === 'true' && ['deploy-preview', 'branch-deploy', 'dev'].includes(env.CONTEXT));
  const image = siteUrl ? new URL('images/social-card.jpg', siteUrl).href : '/images/social-card.jpg';
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    ...(siteUrl && { url: siteUrl }),
    mainEntity: {
      '@type': 'Person',
      name: profile.fullName,
      alternateName: profile.name,
      description: profile.headline,
      ...(siteUrl && { url: siteUrl, image: new URL('images/gibran-profile.jpg', siteUrl).href }),
      sameAs: [profile.github, profile.linkedin, profile.instagram],
      affiliation: { '@type': 'CollegeOrUniversity', name: profile.university },
    },
  };

  return {
    name: 'portfolio-seo',
    apply: 'build',
    transformIndexHtml(html) {
      const tags = [
        { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Mochammad Fani Al Gibran, AI / ML Engineering portfolio, with a monochrome portrait' }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image }, injectTo: 'head' },
        { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'Mochammad Fani Al Gibran, AI / ML Engineering portfolio, with a monochrome portrait' }, injectTo: 'head' },
        { tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(structuredData).replace(/</g, '\\u003c'), injectTo: 'head' },
      ];
      if (siteUrl) tags.push(
        { tag: 'link', attrs: { rel: 'canonical', href: siteUrl }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: siteUrl }, injectTo: 'head' },
      );
      if (preview) tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex, follow' }, injectTo: 'head' });
      return { html: html.replace('<div id="root"></div>', '<div id="root">' + staticPortfolio() + '</div>'), tags };
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source:
        'User-agent: *\nAllow: /\n' + (siteUrl && !preview ? 'Sitemap: ' + siteUrl + 'sitemap.xml\n' : '') });
      if (siteUrl && !preview) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
        escapeHtml(siteUrl) + '</loc></url></urlset>\n' });
    },
  };
}
