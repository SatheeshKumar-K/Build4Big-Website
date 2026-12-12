import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist', 'build4big', 'browser');
const templatePath = path.join(distDir, 'index.html');
const seoDataPath = path.join(rootDir, 'src', 'app', 'seo', 'seo.data.ts');

if (!fs.existsSync(templatePath)) {
  console.error(`Build output not found at ${templatePath}. Run "ng build" first.`);
  process.exit(1);
}

const tsSource = fs.readFileSync(seoDataPath, 'utf8');
const transpiled = ts.transpileModule(tsSource, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  },
});

const moduleObj = { exports: {} };
vm.runInNewContext(transpiled.outputText, {
  exports: moduleObj.exports,
  module: moduleObj,
  console,
});

const { BUILD4BIG_NAP, SEO_PAGES, SEO_POSTS } = moduleObj.exports;
const baseHtml = fs.readFileSync(templatePath, 'utf8');
const todayIso = new Date().toISOString().slice(0, 10);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMetaAndLinks(html, opts) {
  const image = opts.image || BUILD4BIG_NAP.logoUrl;
  const ogType = opts.ogType || 'website';
  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(opts.title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*">/i,
    `<meta name="description" content="${escapeHtml(opts.description)}">`
  );
  out = out.replace(/<meta name="keywords" content="[^"]*">\s*/i, '');
  out = out.replace(
    /<link rel="canonical" href="[^"]*">/i,
    `<link rel="canonical" href="${escapeHtml(opts.canonicalUrl)}">`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en-IN" href="[^"]*">/i,
    `<link rel="alternate" hreflang="en-IN" href="${escapeHtml(opts.canonicalUrl)}">`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="en" href="[^"]*">/i,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(opts.canonicalUrl)}">`
  );
  out = out.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*">/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(opts.canonicalUrl)}">`
  );

  out = out.replace(
    /<meta property="og:type" content="[^"]*">/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}">`
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*">/i,
    `<meta property="og:url" content="${escapeHtml(opts.canonicalUrl)}">`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*">/i,
    `<meta property="og:title" content="${escapeHtml(opts.title)}">`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*">/i,
    `<meta property="og:description" content="${escapeHtml(opts.description)}">`
  );
  out = out.replace(
    /<meta property="og:image" content="[^"]*">/i,
    `<meta property="og:image" content="${escapeHtml(image)}">`
  );
  out = out.replace(
    /<meta name="twitter:url" content="[^"]*">/i,
    `<meta name="twitter:url" content="${escapeHtml(opts.canonicalUrl)}">`
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*">/i,
    `<meta name="twitter:title" content="${escapeHtml(opts.title)}">`
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*">/i,
    `<meta name="twitter:description" content="${escapeHtml(opts.description)}">`
  );
  out = out.replace(
    /<meta name="twitter:image" content="[^"]*">/i,
    `<meta name="twitter:image" content="${escapeHtml(image)}">`
  );

  if (opts.jsonLd) {
    const ldScript = `<script type="application/ld+json" id="b4b-dynamic-ld">${JSON.stringify(opts.jsonLd)}</script>`;
    out = out.replace('</head>', `  ${ldScript}\n</head>`);
  }

  if (opts.bodyHtml) {
    out = out.replace(/<app-root>[\s\S]*?<\/app-root>/i, `<app-root>${opts.bodyHtml}</app-root>`);
  }

  return out;
}

function writeRouteHtml(routeSegments, html) {
  const dir = path.join(distDir, ...routeSegments);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

function renderNavLinks() {
  return `
    <nav aria-label="Build4Big Navigation" style="margin:20px 0;display:flex;flex-wrap:wrap;gap:14px;">
      <a href="/" style="color:#7dd3fc;">Home</a>
      <a href="/about/" style="color:#7dd3fc;">About Us</a>
      <a href="/services/" style="color:#7dd3fc;">Services</a>
      <a href="/web-development/" style="color:#7dd3fc;">Web Development</a>
      <a href="/mobile-app-development/" style="color:#7dd3fc;">Mobile App Development</a>
      <a href="/software-development/" style="color:#7dd3fc;">Software Development</a>
      <a href="/ai-solutions/" style="color:#7dd3fc;">AI Solutions</a>
      <a href="/automation-solutions/" style="color:#7dd3fc;">Automation Solutions</a>
      <a href="/website-development-madurai/" style="color:#7dd3fc;">Madurai</a>
      <a href="/website-development-tamil-nadu/" style="color:#7dd3fc;">Tamil Nadu</a>
      <a href="/website-development-india/" style="color:#7dd3fc;">India</a>
      <a href="/blog/" style="color:#7dd3fc;">Blog</a>
      <a href="/contact/" style="color:#7dd3fc;">Contact</a>
    </nav>
  `;
}

// 1. Prerender all dedicated service, company, and regional pages
for (const page of Object.values(SEO_PAGES)) {
  const url = `${BUILD4BIG_NAP.domain}${page.canonicalPath}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { '@id': `${BUILD4BIG_NAP.domain}/#website` },
        about: { '@id': `${BUILD4BIG_NAP.domain}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUILD4BIG_NAP.domain}/` },
          { '@type': 'ListItem', position: 2, name: `${page.h1} ${page.h1Highlight}`, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: page.schemaServiceName,
        description: page.description,
        provider: { '@id': `${BUILD4BIG_NAP.domain}/#organization` },
        areaServed: page.schemaAreaServed.map((place) => ({ '@type': 'Place', name: place })),
        url,
      },
      ...(page.faqs.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: page.faqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: { '@type': 'Answer', text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const bodyHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#041038;color:#ffffff;padding:48px 24px;min-height:100vh;">
      <main style="max-width:1040px;margin:0 auto;">
        <p style="color:#38bdf8;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;font-size:13px;">${escapeHtml(page.badge)}</p>
        <h1 style="font-size:40px;line-height:1.15;margin:12px 0 16px;">${escapeHtml(page.h1)} ${escapeHtml(page.h1Highlight)}</h1>
        <p style="color:#cbd5e1;font-size:18px;line-height:1.6;">${escapeHtml(page.lead)}</p>
        ${renderNavLinks()}
        <section>
          <h2>Key Capabilities</h2>
          <ul>
            ${page.highlights.map((h) => `<li><strong>${escapeHtml(h.title)}:</strong> ${escapeHtml(h.description)}</li>`).join('\n')}
          </ul>
          <h2>${escapeHtml(page.citiesTitle)}</h2>
          <p>${page.citiesCovered.map(escapeHtml).join(' • ')}</p>
          <h2>Frequently Asked Questions</h2>
          ${page.faqs.map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`).join('\n')}
          <p>Contact ${escapeHtml(BUILD4BIG_NAP.brand)}: ${escapeHtml(BUILD4BIG_NAP.street)}, ${escapeHtml(BUILD4BIG_NAP.city)}, ${escapeHtml(BUILD4BIG_NAP.state)} ${escapeHtml(BUILD4BIG_NAP.postalCode)} | Phone: ${escapeHtml(BUILD4BIG_NAP.phonePrimary)} | WhatsApp: ${escapeHtml(BUILD4BIG_NAP.whatsappDisplay)} | Email: ${escapeHtml(BUILD4BIG_NAP.email)}</p>
        </section>
      </main>
    </div>
  `;

  const html = replaceMetaAndLinks(baseHtml, {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    canonicalUrl: url,
    jsonLd,
    bodyHtml,
  });

  writeRouteHtml([page.slug], html);
}

// 2. Prerender /blog/ index
{
  const url = `${BUILD4BIG_NAP.domain}/blog/`;
  const title = 'Build4Big Tech & SEO Blog | Software, Web, Mobile & AI Guides India';
  const description =
    'Read practical articles on software development, website cost in India, CRM benefits, mobile apps, and AI business automation by Build4Big Technology Solutions.';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        url,
        name: title,
        description,
        isPartOf: { '@id': `${BUILD4BIG_NAP.domain}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUILD4BIG_NAP.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      },
    ],
  };

  const bodyHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#041038;color:#ffffff;padding:48px 24px;min-height:100vh;">
      <main style="max-width:1040px;margin:0 auto;">
        <h1>Build4Big Tech &amp; SEO Blog — Software, Web, Mobile &amp; AI Guides</h1>
        <p style="color:#cbd5e1;">${escapeHtml(description)}</p>
        ${renderNavLinks()}
        <ul>
          ${SEO_POSTS.map((p) => `<li><a href="/blog/${escapeHtml(p.id)}/" style="color:#7dd3fc;">${escapeHtml(p.title)}</a> — ${escapeHtml(p.excerpt)}</li>`).join('\n')}
        </ul>
      </main>
    </div>
  `;

  const html = replaceMetaAndLinks(baseHtml, {
    title,
    description,
    keywords: 'Build4Big blog, software development blog India, website cost in India, AI automation small business',
    canonicalUrl: url,
    jsonLd,
    bodyHtml,
  });
  writeRouteHtml(['blog'], html);
}

// 3. Prerender every /blog/:id/ article
for (const post of SEO_POSTS) {
  const url = `${BUILD4BIG_NAP.domain}/blog/${post.id}/`;
  const title = post.metaTitle || `${post.title} | Build4Big`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: post.image,
        articleSection: post.category,
        keywords: post.keywords,
        datePublished: post.isoDate,
        dateModified: post.updatedIsoDate || post.isoDate,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: post.author, url: `${BUILD4BIG_NAP.domain}/` },
        publisher: { '@id': `${BUILD4BIG_NAP.domain}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUILD4BIG_NAP.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BUILD4BIG_NAP.domain}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  const bodyHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;background:#041038;color:#ffffff;padding:48px 24px;min-height:100vh;">
      <article style="max-width:860px;margin:0 auto;">
        <p style="color:#38bdf8;">${escapeHtml(post.category)} • ${escapeHtml(post.date)} • ${escapeHtml(post.readTime)}</p>
        <h1>${escapeHtml(post.title)}</h1>
        <p style="color:#cbd5e1;font-size:18px;">${escapeHtml(post.excerpt)}</p>
        ${renderNavLinks()}
        ${post.sections
          .map(
            (s) =>
              `<h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((para) => `<p style="color:#e2e8f0;line-height:1.7;">${escapeHtml(para)}</p>`).join('\n')}`
          )
          .join('\n')}
      </article>
    </div>
  `;

  const html = replaceMetaAndLinks(baseHtml, {
    title,
    description: post.excerpt,
    keywords: post.keywords,
    canonicalUrl: url,
    ogType: 'article',
    image: post.image,
    jsonLd,
    bodyHtml,
  });
  writeRouteHtml(['blog', post.id], html);
}

// 4. Generate sitemaps (unified sitemap.xml + split sitemap-pages.xml, sitemap-blog.xml & sitemap_index.xml)
const pageUrls = [
  {
    loc: `${BUILD4BIG_NAP.domain}/`,
    lastmod: todayIso,
    changefreq: 'daily',
    priority: '1.0',
    image: BUILD4BIG_NAP.logoUrl,
    imageTitle: 'Build4Big Technology Solutions - Software, Web, Mobile App & AI Company India',
  },
  ...Object.values(SEO_PAGES).map((p) => ({
    loc: `${BUILD4BIG_NAP.domain}${p.canonicalPath}`,
    lastmod: todayIso,
    changefreq: p.changefreq,
    priority: p.priority,
  })),
  {
    loc: `${BUILD4BIG_NAP.domain}/blog/`,
    lastmod: todayIso,
    changefreq: 'weekly',
    priority: '0.88',
  },
];

const blogUrls = SEO_POSTS.map((p) => ({
  loc: `${BUILD4BIG_NAP.domain}/blog/${p.id}/`,
  lastmod: p.updatedIsoDate || p.isoDate || todayIso,
  changefreq: 'monthly',
  priority: '0.78',
  image: p.image,
  imageTitle: p.imageAlt || p.title,
}));

function buildUrlSetXml(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((u) => {
    const imgTag = u.image
      ? `\n    <image:image>\n      <image:loc>${escapeHtml(u.image)}</image:loc>\n      <image:title>${escapeHtml(u.imageTitle || 'Build4Big')}</image:title>\n    </image:image>`
      : '';
    return `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>${imgTag}\n  </url>`;
  })
  .join('\n')}
</urlset>
`;
}

const sitemapAllXml = buildUrlSetXml([...pageUrls, ...blogUrls]);
const sitemapPagesXml = buildUrlSetXml(pageUrls);
const sitemapBlogXml = buildUrlSetXml(blogUrls);
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BUILD4BIG_NAP.domain}/sitemap-pages.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BUILD4BIG_NAP.domain}/sitemap-blog.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
</sitemapindex>
`;

for (const targetDir of [distDir, path.join(rootDir, 'public')]) {
  fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemapAllXml, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'sitemap-pages.xml'), sitemapPagesXml, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'sitemap-blog.xml'), sitemapBlogXml, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'sitemap_index.xml'), sitemapIndexXml, 'utf8');
}

// 5. Generate SPA fallback 404.html in dist/
fs.copyFileSync(templatePath, path.join(distDir, '404.html'));

console.log(
  `Prerendered ${Object.keys(SEO_PAGES).length} core/regional pages, 1 blog index, ${SEO_POSTS.length} blog posts, and generated sitemap.xml + sitemap_index.xml (${pageUrls.length + blogUrls.length} URLs).`
);
