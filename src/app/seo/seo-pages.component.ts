import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BUILD4BIG_NAP, HOME_FAQS, SEO_PAGES, SEO_POSTS, SeoBlogArticle, SeoPageConfig } from './seo.data';

@Component({
  selector: 'app-seo-landing-page',
  imports: [CommonModule, RouterLink],
  template: `
    <main class="seo-page" *ngIf="page() as p">
      <!-- Dark Futuristic Hero -->
      <section class="seo-hero">
        <div class="seo-hero-glow"></div>
        <div class="container seo-hero-inner">
          <nav class="seo-breadcrumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <span>/</span>
            <span aria-current="page">{{ p.h1 }} {{ p.h1Highlight }}</span>
          </nav>

          <div class="seo-badge">{{ p.badge }}</div>
          <h1 class="seo-h1">
            {{ p.h1 }} <span class="seo-grad">{{ p.h1Highlight }}</span>
          </h1>
          <p class="seo-lead">{{ p.lead }}</p>

          <div class="seo-cta-row">
            <a [href]="nap.whatsappUrl" target="_blank" rel="noopener" class="seo-btn-primary">
              {{ p.ctaLabel }} &rarr;
            </a>
            <a [href]="'tel:' + nap.phoneRaw" class="seo-btn-glass">
              Call {{ nap.phonePrimary }}
            </a>
            <a routerLink="/" fragment="contact" class="seo-btn-glass">
              Get a Free Consultation
            </a>
          </div>

          <div class="seo-trust-strip">
            <span>⌖ {{ p.regionTag }}</span>
            <span>•</span>
            <span>⚡ Core Web Vitals &amp; SEO Ready</span>
            <span>•</span>
            <span>🤖 AI &amp; WhatsApp Lead Capture</span>
          </div>
        </div>
      </section>

      <!-- Core Capabilities -->
      <section class="seo-section">
        <div class="container">
          <div class="seo-section-head">
            <span class="eyebrow">WHY BUILD4BIG</span>
            <h2>Built to Rank, Convert &amp; Scale</h2>
            <p>
              {{ nap.tagline }}. Every website, mobile app, and custom software system we engineer
              combines clean architecture, modern UI/UX, and search visibility.
            </p>
          </div>
          <div class="seo-grid-4">
            <article class="seo-card" *ngFor="let item of p.highlights">
              <div class="seo-card-icon">{{ item.icon }}</div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- Process -->
      <section class="seo-section seo-section-soft">
        <div class="container">
          <div class="seo-section-head">
            <span class="eyebrow">OUR APPROACH</span>
            <h2>How We Deliver Results</h2>
          </div>
          <div class="seo-grid-4">
            <article class="seo-step-card" *ngFor="let st of p.processSteps">
              <span class="seo-step-num">{{ st.step }}</span>
              <h3>{{ st.title }}</h3>
              <p>{{ st.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- Coverage / Capabilities Matrix -->
      <section class="seo-section">
        <div class="container">
          <div class="seo-coverage-box">
            <div class="seo-coverage-copy">
              <span class="eyebrow">VERIFIED STUDIO &amp; DELIVERY</span>
              <h2>{{ p.citiesTitle }}</h2>
              <p>
                From our office at {{ nap.street }}, {{ nap.city }}, {{ nap.state }}
                {{ nap.postalCode }}, {{ nap.brand }} serves startups, SMEs, and enterprises
                across Tamil Nadu and pan-India.
              </p>
              <div class="seo-nap-line">
                <a [href]="nap.mapsUrl" target="_blank" rel="noopener">⌖ {{ nap.street }}, {{ nap.city }} {{ nap.postalCode }}</a>
                <a [href]="'mailto:' + nap.email">✉ {{ nap.email }}</a>
              </div>
            </div>
            <div class="seo-chips-wrap">
              <span class="seo-city-chip" *ngFor="let city of p.citiesCovered">{{ city }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQs -->
      <section class="seo-section seo-section-soft" *ngIf="p.faqs.length">
        <div class="container seo-faq-wrap">
          <div class="seo-section-head">
            <span class="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div class="seo-faq-list">
            <article class="seo-faq-item" *ngFor="let faq of p.faqs; let i = index">
              <button
                type="button"
                class="seo-faq-q"
                (click)="toggleFaq(i)"
                [attr.aria-expanded]="openFaq() === i"
              >
                <span>{{ faq.question }}</span>
                <span class="faq-toggle">{{ openFaq() === i ? '−' : '+' }}</span>
              </button>
              <div class="seo-faq-a" *ngIf="openFaq() === i">
                <p>{{ faq.answer }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Internal Link Hub -->
      <section class="seo-section">
        <div class="container">
          <div class="seo-related-box">
            <div>
              <h3>Explore More Build4Big Services</h3>
              <p>Browse our dedicated web, mobile, software, AI &amp; automation pages.</p>
            </div>
            <div class="seo-related-links">
              <a *ngFor="let link of p.relatedLinks" [routerLink]="link.path" class="seo-related-pill">
                {{ link.label }} &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: `
    .seo-page { background: #ffffff; color: #080f2b; }
    .seo-hero {
      position: relative;
      overflow: hidden;
      background: radial-gradient(circle at 75% 25%, #0d2876 0%, #041038 48%, #02071b 100%);
      color: #ffffff;
      padding: clamp(44px, 6vw, 76px) 0;
    }
    .seo-hero-glow {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 20% 80%, rgba(0, 198, 255, 0.16), transparent 55%);
      pointer-events: none;
    }
    .seo-hero-inner { position: relative; z-index: 1; max-width: 960px; }
    .seo-breadcrumbs {
      display: flex; align-items: center; gap: 8px;
      font-size: 12.5px; color: #9cb3d5; margin-bottom: 18px;
    }
    .seo-breadcrumbs a { color: #7dd3fc; text-decoration: none; }
    .seo-breadcrumbs a:hover { text-decoration: underline; }
    .seo-badge {
      display: inline-block;
      font-size: 11px; font-weight: 800; letter-spacing: 0.12em;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      padding: 6px 14px; border-radius: 999px; margin-bottom: 16px;
    }
    .seo-h1 {
      font: 800 clamp(30px, 4.4vw, 52px)/1.12 'Manrope', sans-serif;
      margin: 0 0 18px; letter-spacing: -0.04em;
    }
    .seo-grad {
      background: linear-gradient(135deg, #38bdf8 0%, #60a5fa 50%, #a78bfa 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .seo-lead {
      font-size: clamp(15px, 1.4vw, 18px); line-height: 1.7;
      color: #cbd5e1; max-width: 780px; margin: 0 0 26px;
    }
    .seo-cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 22px; }
    .seo-btn-primary {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 13px 24px; border-radius: 999px;
      background: linear-gradient(135deg, #0062ff 0%, #00c6ff 100%);
      color: #ffffff; font-weight: 700; font-size: 14px;
      box-shadow: 0 8px 24px rgba(0, 110, 255, 0.35);
    }
    .seo-btn-glass {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 12px 20px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #ffffff; font-weight: 600; font-size: 14px;
    }
    .seo-trust-strip {
      display: flex; flex-wrap: wrap; gap: 10px;
      font-size: 13px; color: #9cb3d5;
    }
    .seo-section { padding: clamp(44px, 5vw, 68px) 0; }
    .seo-section-soft { background: #f6f8ff; }
    .seo-section-head { text-align: center; max-width: 720px; margin: 0 auto 36px; }
    .seo-section-head .eyebrow { margin: 0 auto 10px; }
    .seo-section-head h2 { font: 800 clamp(24px, 3vw, 36px)/1.2 'Manrope', sans-serif; margin: 0 0 10px; }
    .seo-section-head p { color: #55617d; margin: 0; }
    .seo-grid-4 {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px;
    }
    .seo-card, .seo-step-card {
      background: #ffffff; border: 1px solid #e6ebf8; border-radius: 20px;
      padding: 24px; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
    }
    .seo-card-icon {
      width: 44px; height: 44px; border-radius: 12px;
      display: grid; place-items: center;
      background: linear-gradient(135deg, #2563eb, #06b6d4);
      color: #ffffff; font-size: 20px; margin-bottom: 14px;
    }
    .seo-step-num {
      display: inline-block; font: 800 12px 'Manrope', sans-serif;
      color: #2563eb; background: #eff4ff; padding: 4px 10px; border-radius: 999px; margin-bottom: 12px;
    }
    .seo-card h3, .seo-step-card h3 { font: 800 18px/1.3 'Manrope', sans-serif; margin: 0 0 8px; }
    .seo-card p, .seo-step-card p { font-size: 14px; color: #55617d; line-height: 1.6; margin: 0; }
    .seo-coverage-box {
      display: grid; grid-template-columns: 1fr 1.1fr; gap: 32px; align-items: center;
      background: #080f2b; color: #ffffff; border-radius: 24px; padding: clamp(24px, 4vw, 42px);
    }
    .seo-coverage-copy h2 { font: 800 clamp(22px, 2.5vw, 32px)/1.2 'Manrope', sans-serif; margin: 12px 0; }
    .seo-coverage-copy p { color: #cbd5e1; font-size: 14.5px; line-height: 1.7; margin: 0 0 14px; }
    .seo-nap-line { display: flex; flex-wrap: wrap; gap: 14px; font-size: 13.5px; color: #7dd3fc; }
    .seo-chips-wrap { display: flex; flex-wrap: wrap; gap: 10px; }
    .seo-city-chip {
      padding: 8px 14px; border-radius: 999px;
      background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(125, 211, 252, 0.25);
      font-size: 13px; font-weight: 600; color: #e2e8f0;
    }
    .seo-faq-wrap { max-width: 860px; }
    .seo-faq-list { display: flex; flex-direction: column; gap: 12px; }
    .seo-faq-item {
      background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;
    }
    .seo-faq-q {
      width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px;
      padding: 18px 22px; border: 0; background: transparent; text-align: left;
      font: 700 15.5px/1.4 'Manrope', sans-serif; color: #080f2b; cursor: pointer;
    }
    .faq-toggle { font-size: 20px; color: #2563eb; flex-shrink: 0; }
    .seo-faq-a { padding: 0 22px 18px; color: #475569; font-size: 14.5px; line-height: 1.7; }
    .seo-faq-a p { margin: 0; }
    .seo-related-box {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px;
      background: #f1f5ff; border: 1px solid #dbe6ff; border-radius: 20px; padding: 26px 28px;
    }
    .seo-related-box h3 { margin: 0 0 4px; font: 800 20px 'Manrope', sans-serif; }
    .seo-related-box p { margin: 0; font-size: 14px; color: #475569; }
    .seo-related-links { display: flex; flex-wrap: wrap; gap: 10px; }
    .seo-related-pill {
      padding: 10px 16px; border-radius: 999px; background: #ffffff;
      border: 1px solid #cbd8ff; color: #1d4ed8; font-weight: 700; font-size: 13px;
    }
    .seo-related-pill:hover { background: #2563eb; color: #ffffff; }
    @media (max-width: 1024px) {
      .seo-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .seo-coverage-box { grid-template-columns: 1fr; }
    }
    @media (max-width: 600px) {
      .seo-grid-4 { grid-template-columns: 1fr; }
    }
  `,
})
export class SeoLandingPageComponent {
  private route = inject(ActivatedRoute);
  nap = BUILD4BIG_NAP;
  page = signal<SeoPageConfig | undefined>(undefined);
  openFaq = signal<number | null>(0);

  constructor() {
    this.route.data.subscribe((data) => {
      const slug = data['seoSlug'] as string;
      this.page.set(SEO_PAGES[slug]);
      this.openFaq.set(0);
    });
  }

  toggleFaq(idx: number): void {
    this.openFaq.set(this.openFaq() === idx ? null : idx);
  }
}

@Component({
  selector: 'app-seo-blog-list',
  imports: [CommonModule, RouterLink],
  template: `
    <main class="blog-hub">
      <section class="blog-hub-hero">
        <div class="container">
          <nav class="seo-breadcrumbs" aria-label="Breadcrumb">
            <a routerLink="/">Home</a>
            <span>/</span>
            <span aria-current="page">Tech &amp; SEO Journal</span>
          </nav>
          <span class="blog-pill">BUILD4BIG JOURNAL • SOFTWARE, WEB, MOBILE &amp; AI</span>
          <h1>Practical Guides on <span class="blog-grad">Software, Web, Mobile Apps &amp; AI</span></h1>
          <p>
            Original guides from Build4Big Technology Solutions covering software selection, website
            and app costs in India, CRM systems, and AI workflow automation.
          </p>
        </div>
      </section>

      <section class="container blog-hub-grid-wrap">
        <div class="blog-cat-bar">
          <button
            type="button"
            class="cat-btn"
            [class.active]="selectedCategory() === 'All'"
            (click)="selectedCategory.set('All')"
          >
            All Articles ({{ posts.length }})
          </button>
          <button
            type="button"
            class="cat-btn"
            *ngFor="let cat of categories"
            [class.active]="selectedCategory() === cat"
            (click)="selectedCategory.set(cat)"
          >
            {{ cat }}
          </button>
        </div>

        <div class="blog-grid">
          <article class="blog-card" *ngFor="let post of filteredPosts()">
            <a [routerLink]="['/blog', post.id]" class="blog-thumb-link">
              <img [src]="post.image" [alt]="post.imageAlt" [title]="post.title" loading="lazy" decoding="async" />
            </a>
            <div class="blog-card-body">
              <div class="blog-meta-top">
                <span
                  class="blog-cat-badge"
                  [style.background]="post.categoryBg"
                  [style.color]="post.categoryColor"
                >
                  {{ post.category }}
                </span>
                <span class="blog-date">{{ post.date }} • {{ post.readTime }}</span>
              </div>
              <h2>
                <a [routerLink]="['/blog', post.id]">{{ post.title }}</a>
              </h2>
              <p>{{ post.excerpt }}</p>
              <a [routerLink]="['/blog', post.id]" class="blog-read-link">Read Full Guide &rarr;</a>
            </div>
          </article>
        </div>
      </section>
    </main>
  `,
  styles: `
    .blog-hub { background: #f8faff; min-height: 75vh; padding-bottom: 64px; }
    .blog-hub-hero {
      background: radial-gradient(circle at 75% 25%, #0d2876 0%, #041038 55%, #02071b 100%);
      color: #ffffff; padding: 52px 0 44px;
    }
    .seo-breadcrumbs { display: flex; gap: 8px; font-size: 12.5px; color: #9cb3d5; margin-bottom: 14px; }
    .seo-breadcrumbs a { color: #7dd3fc; }
    .blog-pill {
      display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: 0.1em;
      color: #38bdf8; background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35); padding: 5px 12px; border-radius: 999px; margin-bottom: 12px;
    }
    .blog-hub-hero h1 { font: 800 clamp(28px, 4vw, 46px)/1.15 'Manrope', sans-serif; margin: 0 0 12px; }
    .blog-grad {
      background: linear-gradient(135deg, #38bdf8, #818cf8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .blog-hub-hero p { color: #cbd5e1; max-width: 720px; margin: 0; font-size: 16px; line-height: 1.65; }
    .blog-hub-grid-wrap { padding-top: 34px; }
    .blog-cat-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 26px; }
    .cat-btn {
      padding: 8px 16px; border-radius: 999px; border: 1px solid #dbe3f6;
      background: #ffffff; color: #334155; font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .cat-btn.active { background: #2563eb; color: #ffffff; border-color: #2563eb; }
    .blog-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
    .blog-card {
      background: #ffffff; border: 1px solid #e6ebf8; border-radius: 20px; overflow: hidden;
      display: flex; flex-direction: column; box-shadow: 0 10px 26px rgba(15, 23, 42, 0.05);
      transition: transform 0.2s ease;
    }
    .blog-card:hover { transform: translateY(-4px); }
    .blog-thumb-link img { width: 100%; height: 196px; object-fit: cover; display: block; }
    .blog-card-body { padding: 20px; display: flex; flex-direction: column; flex: 1; }
    .blog-meta-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
    .blog-cat-badge { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; }
    .blog-date { font-size: 12px; color: #64748b; }
    .blog-card-body h2 { font: 800 18px/1.35 'Manrope', sans-serif; margin: 0 0 10px; color: #080f2b; }
    .blog-card-body p { font-size: 13.5px; color: #55617d; line-height: 1.6; margin: 0 0 16px; flex: 1; }
    .blog-read-link { font-size: 13.5px; font-weight: 700; color: #2563eb; }
    @media (max-width: 980px) { .blog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .blog-grid { grid-template-columns: 1fr; } }
  `,
})
export class SeoBlogListComponent {
  posts = SEO_POSTS;
  categories = Array.from(new Set(SEO_POSTS.map((p) => p.category)));
  selectedCategory = signal<string>('All');

  filteredPosts() {
    const cat = this.selectedCategory();
    return cat === 'All' ? this.posts : this.posts.filter((p) => p.category === cat);
  }
}

@Component({
  selector: 'app-landing-seo-section',
  imports: [CommonModule, RouterLink],
  template: `
    <section class="landing-seo-band" aria-labelledby="seo-regions-heading">
      <div class="container">
        <div class="seo-band-head">
          <span class="seo-band-pill">BUILD4BIG TECHNOLOGY SOLUTIONS • MADURAI • TAMIL NADU • INDIA</span>
          <h2 id="seo-regions-heading">
            Dedicated <span class="seo-band-grad">Software, Web, App &amp; AI Services</span> Across India
          </h2>
          <p>
            Build Digital Solutions for a Bigger Tomorrow. Explore our specialized engineering practices
            and regional pages designed to serve startups, SMEs, and enterprises across India.
          </p>
        </div>

        <!-- Core Service Deep-Links -->
        <div class="service-hub-strip">
          <a routerLink="/web-development" class="service-hub-pill">Web Development &rarr;</a>
          <a routerLink="/mobile-app-development" class="service-hub-pill">Mobile App Development &rarr;</a>
          <a routerLink="/software-development" class="service-hub-pill">Custom Software (CRM / ERP) &rarr;</a>
          <a routerLink="/ai-solutions" class="service-hub-pill">AI Solutions &amp; Chatbots &rarr;</a>
          <a routerLink="/automation-solutions" class="service-hub-pill">Automation Solutions &rarr;</a>
          <a routerLink="/services" class="service-hub-pill">All Services &rarr;</a>
          <a routerLink="/about" class="service-hub-pill">About Us &rarr;</a>
          <a routerLink="/blog" class="service-hub-pill">Tech &amp; SEO Blog &rarr;</a>
        </div>

        <div class="region-hub-grid">
          <a routerLink="/website-development-madurai" class="region-card">
            <span class="region-tag">VERIFIED OFFICE • MADURAI</span>
            <h3>Website &amp; Software Company in Madurai</h3>
            <p>
              Local web design, e-commerce, mobile apps &amp; Google Maps SEO from our Kalavasal,
              Madurai office.
            </p>
            <span class="region-cta">Explore Madurai Services &rarr;</span>
          </a>

          <a routerLink="/website-development-tamil-nadu" class="region-card">
            <span class="region-tag">STATE-WIDE • TAMIL NADU</span>
            <h3>Software &amp; Web Development in Tamil Nadu</h3>
            <p>
              Corporate portals, export sites &amp; custom software serving Chennai, Coimbatore,
              Madurai, Trichy, Salem &amp; Tiruppur.
            </p>
            <span class="region-cta">Explore Tamil Nadu Solutions &rarr;</span>
          </a>

          <a routerLink="/website-development-india" class="region-card">
            <span class="region-tag">PAN-INDIA • REMOTE DELIVERY</span>
            <h3>Software, Web &amp; AI Company in India</h3>
            <p>
              Full-stack web platforms, Flutter apps, SaaS &amp; AI automation serving Kerala,
              Bengaluru, Mumbai, Delhi NCR &amp; India.
            </p>
            <span class="region-cta">Explore Pan-India Delivery &rarr;</span>
          </a>
        </div>

        <div class="home-faq-box">
          <div class="home-faq-header">
            <h3>Frequently Asked Questions</h3>
            <div class="home-faq-quicklinks">
              <a [href]="nap.whatsappUrl" target="_blank" rel="noopener">Get a Free Consultation</a>
              <a routerLink="/contact">Contact Us</a>
            </div>
          </div>

          <div class="home-faq-grid">
            <article class="home-faq-item" *ngFor="let faq of faqs; let i = index">
              <button
                type="button"
                class="home-faq-btn"
                (click)="toggleFaq(i)"
                [attr.aria-expanded]="openFaq() === i"
              >
                <span>{{ faq.question }}</span>
                <span class="home-faq-icon">{{ openFaq() === i ? '−' : '+' }}</span>
              </button>
              <div class="home-faq-ans" *ngIf="openFaq() === i">
                <p>{{ faq.answer }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .landing-seo-band {
      background: linear-gradient(180deg, #f8faff 0%, #eef4ff 100%);
      padding: clamp(48px, 6vw, 76px) 0;
      color: #080f2b;
      border-top: 1px solid #e4ecff;
    }
    .seo-band-head { text-align: center; max-width: 800px; margin: 0 auto 24px; }
    .seo-band-pill {
      display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: 0.14em;
      color: #2563eb; background: #e8f0ff; border: 1px solid #c7d8fe;
      padding: 4px 14px; border-radius: 999px; margin-bottom: 12px;
    }
    .seo-band-head h2 {
      font: 800 clamp(24px, 3vw, 38px)/1.18 'Manrope', sans-serif;
      margin: 0 0 12px; color: #080f2b;
    }
    .seo-band-grad {
      background: linear-gradient(135deg, #2563eb 0%, #6366f1 60%, #06b6d4 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .seo-band-head p { color: #55617d; font-size: 15px; line-height: 1.65; margin: 0; }
    .service-hub-strip {
      display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;
      margin-bottom: 32px;
    }
    .service-hub-pill {
      padding: 9px 16px; border-radius: 999px; background: #ffffff;
      border: 1px solid #d7e3ff; color: #1e40af; font-size: 13px; font-weight: 700;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.05);
      transition: all 0.2s ease;
    }
    .service-hub-pill:hover {
      background: #2563eb; color: #ffffff; border-color: #2563eb; transform: translateY(-2px);
    }
    .region-hub-grid {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-bottom: 36px;
    }
    .region-card {
      display: flex; flex-direction: column;
      background: #ffffff; border: 1px solid #dfe8ff; border-radius: 20px; padding: 24px;
      box-shadow: 0 12px 30px rgba(37, 99, 235, 0.06);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .region-card:hover {
      transform: translateY(-4px); border-color: #3159f5;
      box-shadow: 0 18px 36px rgba(49, 89, 245, 0.12);
    }
    .region-tag {
      font-size: 10.5px; font-weight: 800; letter-spacing: 0.1em; color: #2563eb; margin-bottom: 10px;
    }
    .region-card h3 { font: 800 19px/1.3 'Manrope', sans-serif; margin: 0 0 8px; color: #080f2b; }
    .region-card p { font-size: 13.5px; color: #55617d; line-height: 1.6; margin: 0 0 14px; flex: 1; }
    .region-cta { font-size: 13px; font-weight: 700; color: #2563eb; }
    .home-faq-box {
      background: #ffffff; border: 1px solid #dfe8ff; border-radius: 22px; padding: clamp(20px, 3vw, 32px);
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.04);
    }
    .home-faq-header {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px;
      margin-bottom: 18px;
    }
    .home-faq-header h3 { font: 800 20px/1.25 'Manrope', sans-serif; margin: 0; color: #080f2b; }
    .home-faq-quicklinks { display: flex; flex-wrap: wrap; gap: 10px; }
    .home-faq-quicklinks a {
      font-size: 12.5px; font-weight: 700; color: #1d4ed8;
      background: #eff4ff; padding: 7px 14px; border-radius: 999px;
    }
    .home-faq-grid { display: flex; flex-direction: column; gap: 10px; }
    .home-faq-item { border: 1px solid #e7ecf8; border-radius: 14px; overflow: hidden; }
    .home-faq-btn {
      width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 12px;
      padding: 15px 18px; border: 0; background: #fafcff; text-align: left;
      font: 700 14.5px/1.4 'Manrope', sans-serif; color: #080f2b; cursor: pointer;
    }
    .home-faq-icon { font-size: 18px; color: #2563eb; flex-shrink: 0; }
    .home-faq-ans { padding: 4px 18px 16px; background: #ffffff; }
    .home-faq-ans p { margin: 0; font-size: 14px; color: #475569; line-height: 1.65; }
    @media (max-width: 960px) { .region-hub-grid { grid-template-columns: 1fr; } }
  `,
})
export class LandingSeoSectionComponent {
  nap = BUILD4BIG_NAP;
  faqs = HOME_FAQS;
  openFaq = signal<number | null>(0);

  toggleFaq(idx: number): void {
    this.openFaq.set(this.openFaq() === idx ? null : idx);
  }
}

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <main class="nf-page">
      <div class="container nf-card">
        <span class="nf-code">404</span>
        <h1>Page Not Found</h1>
        <p>
          The URL you requested does not exist on Build4Big Technology Solutions. Explore our core
          software, website, mobile app, and AI automation pages below.
        </p>
        <div class="nf-links">
          <a routerLink="/" class="nf-btn-primary">Back to Home</a>
          <a routerLink="/services" class="nf-btn">All Services</a>
          <a routerLink="/web-development" class="nf-btn">Web Development</a>
          <a routerLink="/mobile-app-development" class="nf-btn">Mobile Apps</a>
          <a routerLink="/software-development" class="nf-btn">Software Development</a>
          <a routerLink="/ai-solutions" class="nf-btn">AI Solutions</a>
          <a routerLink="/contact" class="nf-btn">Contact Us</a>
        </div>
      </div>
    </main>
  `,
  styles: `
    .nf-page {
      min-height: 68vh; display: flex; align-items: center; justify-content: center;
      padding: 64px 20px; background: #f8faff;
    }
    .nf-card {
      max-width: 720px; text-align: center; background: #ffffff;
      border: 1px solid #e2e8f0; border-radius: 24px; padding: 42px 28px;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.06);
    }
    .nf-code {
      display: inline-block; font: 800 13px 'Manrope', sans-serif;
      color: #2563eb; background: #eff4ff; padding: 6px 14px; border-radius: 999px; margin-bottom: 12px;
    }
    .nf-card h1 { font: 800 34px/1.2 'Manrope', sans-serif; margin: 0 0 12px; color: #080f2b; }
    .nf-card p { color: #55617d; font-size: 15.5px; line-height: 1.65; margin: 0 0 24px; }
    .nf-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
    .nf-btn-primary {
      padding: 11px 20px; border-radius: 999px; background: #2563eb; color: #ffffff;
      font-weight: 700; font-size: 13.5px;
    }
    .nf-btn {
      padding: 10px 16px; border-radius: 999px; background: #f1f5ff; color: #1e40af;
      border: 1px solid #dbe6ff; font-weight: 700; font-size: 13.5px;
    }
  `,
})
export class NotFoundComponent {}

@Component({
  selector: 'app-blog-detail-page',
  imports: [CommonModule, RouterLink],
  template: `
    <main class="page container detail">
      <nav style="display:flex;gap:8px;font-size:13px;color:#64748b;margin-bottom:14px;" aria-label="Breadcrumb">
        <a routerLink="/" style="color:#2563eb;font-weight:600;">Home</a>
        <span>/</span>
        <a routerLink="/blog" style="color:#2563eb;font-weight:600;">Journal</a>
        <span>/</span>
        <span>{{ post?.category || 'Article' }}</span>
      </nav>
      <div class="eyebrow">{{ post?.category || 'Build4Big Journal' }}</div>
      <h1>{{ post?.title || 'Ideas that turn technology into impact' }}</h1>
      <p class="detail-meta-line">{{ post?.date }} • {{ post?.readTime || '5 min read' }} • By {{ post?.author || 'Build4Big Team' }}</p>
      <img
        [src]="post?.image || 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80'"
        [alt]="post?.imageAlt || post?.title || 'Build4Big Technology Solutions Article'"
        [title]="post?.title || 'Build4Big Journal'"
        loading="lazy"
        decoding="async"
      />
      <p class="lead-excerpt">{{ post?.excerpt }}</p>
      <ng-container *ngFor="let sec of post?.sections">
        <h2 style="font-size:24px;margin:26px 0 10px;color:#080f2b;">{{ sec.heading }}</h2>
        <p *ngFor="let para of sec.paragraphs">{{ para }}</p>
      </ng-container>
      <div style="margin:28px 0;padding:22px;border-radius:16px;background:#f1f5ff;border:1px solid #dbe6ff;">
        <h3 style="margin:0 0 8px;font-size:18px;color:#080f2b;">Need Website, App, or AI Software Development?</h3>
        <p style="margin:0 0 14px;font-size:14.5px;color:#475569;">
          Build4Big in Madurai serves startups and enterprises across Tamil Nadu and India.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <a *ngFor="let link of post?.internalLinks" [routerLink]="link.path" class="btn">{{ link.label }}</a>
          <a routerLink="/blog" class="btn">← All Articles</a>
        </div>
      </div>
    </main>
  `,
  styles: `
    .detail { max-width: 760px; }
    .detail h1 { font-size: clamp(28px, 4vw, 42px); line-height: 1.15; margin: 12px 0 6px; }
    .detail-meta-line { font-size: 13px; color: #5b6782; margin-bottom: 20px; }
    .detail img {
      width: 100%; height: 360px; object-fit: cover; border-radius: 20px;
      margin: 15px 0 25px; box-shadow: 0 16px 36px rgba(12, 28, 64, 0.12);
    }
    .detail p { font-size: 16px; line-height: 1.9; color: #475569; margin-bottom: 20px; }
    .detail p.lead-excerpt { font-size: 18px; font-weight: 500; color: #1a2542; line-height: 1.75; }
    .detail .btn { margin-top: 8px; }
  `,
})
export class BlogDetailPageComponent {
  post?: SeoBlogArticle;
  constructor(route: ActivatedRoute) {
    route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.post = SEO_POSTS.find((p) => p.id === id) || SEO_POSTS[0];
    });
  }
}
