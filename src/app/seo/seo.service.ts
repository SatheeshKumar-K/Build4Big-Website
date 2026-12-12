import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { BUILD4BIG_NAP, HOME_FAQS, SEO_PAGES, SEO_POSTS, SeoBlogArticle, SeoPageConfig } from './seo.data';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  robots?: string;
  ogType?: 'website' | 'article';
  imageUrl?: string;
  jsonLd?: Record<string, unknown>;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  private readonly defaultRobots =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  private readonly defaultTitle =
    'Build4Big Technology Solutions | Software, Web, Mobile App & AI Company India';
  private readonly defaultDescription =
    'Build4Big Technology Solutions builds custom software, responsive websites, mobile apps & AI automation in Madurai, Tamil Nadu for businesses across India.';
  private readonly defaultKeywords =
    'Build4Big, Build4Big Technology Solutions, Software Development Company in India, Web Development Company, Mobile App Development Company, Custom Software Development, AI Automation Services, Madurai, Tamil Nadu';

  applyForPath(rawUrl: string): void {
    const cleanPath = (rawUrl.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';
    const slug = cleanPath === '/' ? '' : cleanPath.replace(/^\//, '');

    if (cleanPath === '/') {
      this.apply({
        title: this.defaultTitle,
        description: this.defaultDescription,
        keywords: this.defaultKeywords,
        canonicalUrl: `${BUILD4BIG_NAP.domain}/`,
        ogType: 'website',
        jsonLd: this.buildPageSchema({
          url: `${BUILD4BIG_NAP.domain}/`,
          name: this.defaultTitle,
          description: this.defaultDescription,
          breadcrumbs: [{ name: 'Home', url: `${BUILD4BIG_NAP.domain}/` }],
          faqs: HOME_FAQS,
        }),
      });
      return;
    }

    if (slug === 'blog') {
      const url = `${BUILD4BIG_NAP.domain}/blog/`;
      const title = 'Build4Big Tech & SEO Blog | Software, Web, Mobile & AI Guides India';
      const description =
        'Read practical articles on software development, website cost in India, CRM benefits, mobile apps, and AI business automation by Build4Big Technology Solutions.';
      this.apply({
        title,
        description,
        keywords:
          'Build4Big blog, software development blog India, website cost in India, AI automation small business, CRM benefits',
        canonicalUrl: url,
        ogType: 'website',
        jsonLd: this.buildPageSchema({
          url,
          name: title,
          description,
          breadcrumbs: [
            { name: 'Home', url: `${BUILD4BIG_NAP.domain}/` },
            { name: 'Blog', url },
          ],
        }),
      });
      return;
    }

    if (slug.startsWith('blog/')) {
      const postId = slug.slice('blog/'.length);
      const post = SEO_POSTS.find((p) => p.id === postId);
      if (post) {
        this.applyBlogPost(post);
        return;
      }
    }

    if (slug.startsWith('client/')) {
      this.apply({
        title: 'Client Project Preview | Build4Big Technology Solutions',
        description: 'Live interactive project preview engineered by Build4Big Technology Solutions.',
        keywords: 'Build4Big portfolio preview',
        canonicalUrl: `${BUILD4BIG_NAP.domain}/${slug}/`,
        robots: 'noindex, follow',
      });
      return;
    }

    const config = SEO_PAGES[slug];
    if (config) {
      this.applyPageConfig(config);
      return;
    }

    // 404 Not Found route
    this.apply({
      title: 'Page Not Found (404) | Build4Big Technology Solutions',
      description:
        'The page you are looking for could not be found. Explore Build4Big web, mobile app, custom software, and AI automation services.',
      keywords: 'Build4Big 404',
      canonicalUrl: `${BUILD4BIG_NAP.domain}/`,
      robots: 'noindex, follow',
    });
  }

  private applyPageConfig(config: SeoPageConfig): void {
    const url = `${BUILD4BIG_NAP.domain}${config.canonicalPath}`;
    this.apply({
      title: config.title,
      description: config.description,
      keywords: config.keywords,
      canonicalUrl: url,
      ogType: 'website',
      jsonLd: this.buildPageSchema({
        url,
        name: config.title,
        description: config.description,
        breadcrumbs: [
          { name: 'Home', url: `${BUILD4BIG_NAP.domain}/` },
          { name: `${config.h1} ${config.h1Highlight}`, url },
        ],
        faqs: config.faqs,
        serviceName: config.schemaServiceName,
        areaServed: config.schemaAreaServed,
      }),
    });
  }

  private applyBlogPost(post: SeoBlogArticle): void {
    const url = `${BUILD4BIG_NAP.domain}/blog/${post.id}/`;
    this.apply({
      title: post.metaTitle || `${post.title} | Build4Big`,
      description: post.excerpt,
      keywords: post.keywords,
      canonicalUrl: url,
      ogType: 'article',
      imageUrl: post.image,
      jsonLd: {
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
      },
    });
  }

  private buildPageSchema(opts: {
    url: string;
    name: string;
    description: string;
    breadcrumbs: { name: string; url: string }[];
    faqs?: { question: string; answer: string }[];
    serviceName?: string;
    areaServed?: string[];
  }): Record<string, unknown> {
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        '@id': `${opts.url}#webpage`,
        url: opts.url,
        name: opts.name,
        description: opts.description,
        isPartOf: { '@id': `${BUILD4BIG_NAP.domain}/#website` },
        about: { '@id': `${BUILD4BIG_NAP.domain}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: opts.breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: item.url,
        })),
      },
    ];

    if (opts.serviceName) {
      graph.push({
        '@type': 'Service',
        name: opts.serviceName,
        description: opts.description,
        provider: { '@id': `${BUILD4BIG_NAP.domain}/#organization` },
        areaServed: (opts.areaServed || ['Madurai', 'Tamil Nadu', 'India']).map((place) => ({
          '@type': 'Place',
          name: place,
        })),
        url: opts.url,
      });
    }

    if (opts.faqs && opts.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: opts.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return {
      '@context': 'https://schema.org',
      '@graph': graph,
    };
  }

  private apply(meta: RouteSeoMeta): void {
    this.title.setTitle(meta.title);
    const image = meta.imageUrl || BUILD4BIG_NAP.logoUrl;
    const ogType = meta.ogType || 'website';
    const robots = meta.robots || this.defaultRobots;

    this.meta.updateTag({ name: 'description', content: meta.description });
    this.meta.removeTag('name="keywords"');
    this.meta.updateTag({ name: 'robots', content: robots });
    this.meta.updateTag({ name: 'googlebot', content: robots });
    this.meta.updateTag({ property: 'og:type', content: ogType });
    this.meta.updateTag({ property: 'og:url', content: meta.canonicalUrl });
    this.meta.updateTag({ property: 'og:title', content: meta.title });
    this.meta.updateTag({ property: 'og:description', content: meta.description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ name: 'twitter:url', content: meta.canonicalUrl });
    this.meta.updateTag({ name: 'twitter:title', content: meta.title });
    this.meta.updateTag({ name: 'twitter:description', content: meta.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.upsertLink('canonical', meta.canonicalUrl);
    this.upsertHreflang('en-IN', meta.canonicalUrl);
    this.upsertHreflang('en', meta.canonicalUrl);
    this.upsertHreflang('x-default', meta.canonicalUrl);

    if (meta.jsonLd) {
      this.upsertJsonLd('b4b-dynamic-ld', meta.jsonLd);
    }
  }

  private upsertLink(rel: string, href: string): void {
    const head = this.doc?.head;
    if (!head) return;
    let el = head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private upsertHreflang(hreflang: string, href: string): void {
    const head = this.doc?.head;
    if (!head) return;
    let el = head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', 'alternate');
      el.setAttribute('hreflang', hreflang);
      head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private upsertJsonLd(id: string, data: Record<string, unknown>): void {
    const head = this.doc?.head;
    if (!head) return;
    let script = head.querySelector(`script#${id}`) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.type = 'application/ld+json';
      script.id = id;
      head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
