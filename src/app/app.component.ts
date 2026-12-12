import { AfterViewInit, Component, ElementRef, HostListener, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  Routes,
} from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';
// SEO blog & landing routes lazy-loaded from ./seo/seo-pages.component
import { AnalyticsService } from './seo/analytics.service';
import { SeoService } from './seo/seo.service';
import { LandingSeoSectionComponent } from './seo/seo-pages.component';

type Service = { icon: string; title: string; text: string };
type Post = {
  id: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  category: string;
  categoryBg: string;
  categoryColor: string;
  featured?: boolean;
  readTime?: string;
  author?: string;
};
const services: Service[] = [
  ['⌘', 'Web Development', 'Modern, responsive and scalable websites.'],
  [
    '▣',
    'Mobile App Development',
    'Android & iOS applications for your business.',
  ],
  [
    '</>',
    'Software Development',
    'Custom software solutions tailored to your needs.',
  ],
  ['✦', 'UI/UX Design', 'Modern, intuitive and engaging user experience design.'],
  [
    '⚙',
    'Automation Solutions',
    'Automate repetitive tasks and improve efficiency.',
  ],
  [
    '♟',
    'IT Consulting',
    'Strategic technology advice for your business growth.',
  ],
].map(([icon, title, text]) => ({ icon, title, text }));
const posts: Post[] = [
  {
    id: 'tech-changing-small-businesses',
    title: 'How Technology is Changing Small Businesses',
    date: 'Aug 14, 2025',
    category: 'Technology',
    categoryBg: '#eff6ff',
    categoryColor: '#2563eb',
    featured: true,
    readTime: '6 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80',
    excerpt:
      'Explore how modern technology is helping small businesses work smarter, reach more customers and create new opportunities.',
  },
  {
    id: 'ai-everyday-work',
    title: 'Practical Ways to Use AI in Everyday Work',
    date: 'Aug 10, 2025',
    category: 'AI & Automation',
    categoryBg: '#dbeafe',
    categoryColor: '#1d4ed8',
    readTime: '4 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Discover actionable strategies for integrating AI tools into daily workflows to boost efficiency.',
  },
  {
    id: 'web-trends-2026',
    title: 'Top Web Development Trends in 2026',
    date: 'Aug 08, 2025',
    category: 'Web Development',
    categoryBg: '#ede9fe',
    categoryColor: '#6d28d9',
    readTime: '6 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Next-generation frameworks, edge rendering, and responsive design systems dominating web development.',
  },
  {
    id: 'turning-ideas-into-products',
    title: 'Turning Ideas into Real Products',
    date: 'Aug 05, 2025',
    category: 'Business',
    categoryBg: '#fef3c7',
    categoryColor: '#b45309',
    readTime: '4 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'A step-by-step roadmap from initial conceptualization and UX wireframing to launching a viable software product.',
  },
  {
    id: 'mobile-apps-business-growth',
    title: 'Why Mobile Apps are Important for Business Growth',
    date: 'Aug 03, 2025',
    category: 'Mobile & Apps',
    categoryBg: '#fce7f3',
    categoryColor: '#be185d',
    readTime: '5 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Why mobile-first presence is essential for client retention, direct notifications, and brand loyalty.',
  },
  {
    id: 'turn-idea-successful-product',
    title: 'How to Turn Your Idea into a Successful Product',
    date: 'Jul 28, 2025',
    category: 'Business',
    categoryBg: '#fef3c7',
    categoryColor: '#b45309',
    readTime: '5 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Validation techniques, iterative prototyping, and building lean feedback loops for sustainable startup growth.',
  },
  {
    id: 'ui-ux-digital-success',
    title: 'The Role of UI/UX in Digital Success',
    date: 'Jul 20, 2025',
    category: 'Web Development',
    categoryBg: '#ede9fe',
    categoryColor: '#6d28d9',
    readTime: '6 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1581291518655-9523b932edd8?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'Intuitive navigation, frictionless checkout flows, and clean visual hierarchies directly drive conversions.',
  },
  {
    id: 'real-world-ai-in-action',
    title: '5 Real-World Examples of AI in Action',
    date: 'Jul 15, 2025',
    category: 'AI & Automation',
    categoryBg: '#dbeafe',
    categoryColor: '#1d4ed8',
    readTime: '4 min read',
    author: 'Build4Big Team',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'From automated customer response bots to intelligent predictive analytics in manufacturing and retail.',
  },
];
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `<header>
    <a href="#home" (click)="scrollTo('home', $event)" class="logo header-logo" aria-label="Build4Big home">
      <span class="brand-image"><img src="build4big-logo-cutout.webp" alt="Build4Big Technology Solutions" width="62" height="62" fetchpriority="high" decoding="async" /></span>
      <span class="brand-title">Build4Big</span>
    </a>
    <button class="menu" (click)="open.set(!open())" aria-label="Toggle navigation" [attr.aria-expanded]="open()">
      {{ open() ? '✕' : '☰' }}
    </button>
    <nav [class.show]="open()">
      <a
        href="#home"
        [class.active]="activeSection() === 'home'"
        (click)="scrollTo('home', $event)"
        >Home</a
      >
      <a
        href="#about"
        [class.active]="activeSection() === 'about'"
        (click)="scrollTo('about', $event)"
        >About</a
      >
      <a
        href="#services"
        [class.active]="activeSection() === 'services'"
        (click)="scrollTo('services', $event)"
        >Product</a
      >
      <a
        href="#solutions"
        [class.active]="activeSection() === 'solutions'"
        (click)="scrollTo('solutions', $event)"
        >Solutions</a
      >
      <a
        routerLink="/blog"
        routerLinkActive="active"
        (click)="open.set(false)"
        >Blog</a
      >
      <a
        href="#contact"
        [class.active]="activeSection() === 'contact'"
        (click)="scrollTo('contact', $event)"
        >Contact</a
      >
      <a
        href="#contact"
        class="start-btn-mobile"
        (click)="scrollTo('contact', $event)"
        >Get Started &rarr;</a
      >
    </nav>
    <a href="#contact" (click)="scrollTo('contact', $event)" class="start-btn">Get Started &rarr;</a>
  </header>`,
  styles: `
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 1000;
      width: 100%;
    }
    header {
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1240px;
      margin: 0 auto;
      padding: 0 24px;
      color: #ffffff;
      box-sizing: border-box;
    }
    .logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      flex-shrink: 0;
    }
    .brand-title {
      font-weight: 800;
      font-family: 'Manrope', sans-serif;
      font-size: 19px;
      letter-spacing: -0.03em;
      color: #ffffff !important;
    }
    nav {
      display: flex;
      align-items: center;
      gap: 24px;
      margin-left: auto;
      margin-right: 24px;
      font-size: 14px;
      font-weight: 600;
      font-family: 'DM Sans', sans-serif;
    }
    nav a {
      color: #9cb3d5;
      text-decoration: none;
      padding: 6px 0;
      position: relative;
      transition: color 0.22s ease;
      letter-spacing: 0.01em;
      white-space: nowrap;
    }
    nav a:hover {
      color: #ffffff;
    }
    nav a.active {
      color: #ffffff;
      font-weight: 700;
    }
    nav a.active::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 2.5px;
      background: linear-gradient(90deg, #00d2ff, #0066ff);
      border-radius: 4px;
      box-shadow: 0 0 10px rgba(0, 210, 255, 0.7);
    }
    .start-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 13.5px;
      font-weight: 700;
      font-family: 'DM Sans', sans-serif;
      background: linear-gradient(135deg, #0052cc 0%, #0284c7 100%);
      color: #ffffff !important;
      padding: 8px 20px;
      border-radius: 25px;
      text-decoration: none;
      white-space: nowrap;
      flex-shrink: 0;
      box-shadow: 0 4px 18px rgba(0, 110, 255, 0.4);
      transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
    }
    .start-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 198, 255, 0.5);
      filter: brightness(1.08);
    }
    .menu {
      display: none;
      background: none;
      border: 0;
      font-size: 26px;
      color: #ffffff;
      margin-left: auto;
      cursor: pointer;
      padding: 8px 12px;
      min-width: 44px;
      min-height: 44px;
      align-items: center;
      justify-content: center;
      -webkit-tap-highlight-color: transparent;
    }
    .start-btn-mobile {
      display: none;
    }
    @media (min-width: 1440px) {
      header {
        max-width: 1400px;
        padding: 0 32px;
      }
    }
    @media (min-width: 1680px) {
      header {
        max-width: 1620px;
        padding: 0 40px;
      }
    }
    @media (min-width: 1920px) {
      header {
        max-width: 1840px;
        height: 74px;
        padding: 0 48px;
      }
      .brand-title {
        font-size: 22px;
      }
      nav {
        gap: 32px;
        font-size: 15.5px;
      }
      .start-btn {
        padding: 10px 24px;
        font-size: 14.5px;
      }
    }
    @media (min-width: 2400px) {
      header {
        width: 92%;
        max-width: 2360px;
        height: 80px;
        padding: 0 60px;
      }
      .brand-title {
        font-size: 24px;
      }
      nav {
        gap: 38px;
        font-size: 16.5px;
      }
      .start-btn {
        padding: 11px 26px;
        font-size: 15.5px;
      }
    }
    @media (min-width: 2800px) {
      header {
        width: 90%;
        max-width: 2640px;
        height: 84px;
        padding: 0 72px;
      }
      .brand-title {
        font-size: 26px;
      }
      nav {
        gap: 44px;
        font-size: 17.5px;
      }
      .start-btn {
        padding: 12px 28px;
        font-size: 16.5px;
      }
    }
    @media (max-width: 1024px) {
      nav {
        gap: 20px;
        margin-right: 22px;
      }
      .start-btn {
        padding: 9px 18px;
        font-size: 13.5px;
      }
    }
    @media (max-width: 860px) {
      header {
        height: 60px;
        padding: 0 16px;
      }
      .brand-title {
        font-size: 18px;
      }
      .start-btn {
        display: none;
      }
      .start-btn-mobile {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        width: 100%;
        text-align: center;
        margin-top: 8px;
        padding: 12px 20px;
        border-radius: 25px;
        background: linear-gradient(135deg, #0052cc 0%, #0284c7 100%);
        color: #ffffff !important;
        font-weight: 700;
        font-size: 15px;
        min-height: 44px;
        box-shadow: 0 4px 18px rgba(0, 110, 255, 0.4);
      }
      .menu {
        display: inline-flex;
      }
      nav {
        display: none;
        position: absolute;
        z-index: 1001;
        top: 60px;
        left: 12px;
        right: 12px;
        margin: 0;
        padding: 16px 20px;
        background: #061138;
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #ffffff;
        border-radius: 16px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }
      nav.show {
        display: flex;
      }
      nav a {
        color: #b2c5e5;
        font-size: 16px;
        width: 100%;
        padding: 10px 0;
        min-height: 44px;
        display: flex;
        align-items: center;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      }
      nav a:last-child {
        border-bottom: none;
      }
      nav a.active {
        color: #00d2ff;
      }
      nav a.active::after {
        display: none;
      }
    }
  `,
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  open = signal(false);
  activeSection = signal('home');
  private router = inject(Router);
  private scrollListener?: () => void;

  ngAfterViewInit(): void {
    if (typeof window !== 'undefined') {
      const updateActive = () => {
        const sections = ['home', 'about', 'services', 'solutions', 'contact'];
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const triggerPos = currentScrollY + 140;
        for (let i = sections.length - 1; i >= 0; i--) {
          const el = document.getElementById(sections[i]);
          if (el) {
            const top = el.getBoundingClientRect().top + currentScrollY;
            if (top <= triggerPos) {
              this.activeSection.set(sections[i]);
              return;
            }
          }
        }
        this.activeSection.set('home');
      };

      let rafId = 0;
      const onScroll = () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          updateActive();
        });
      };
      this.scrollListener = onScroll;
      window.addEventListener('scroll', onScroll, { passive: true });
      requestAnimationFrame(updateActive);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined' && this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  scrollTo(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.open.set(false);
    this.activeSection.set(sectionId);

    const performScroll = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        const headerEl = document.querySelector('app-header header, app-header, header');
        const headerHeight = headerEl ? (headerEl as HTMLElement).offsetHeight : 64;
        const extraGap = 0;
        const rect = el.getBoundingClientRect();
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const top = rect.top + currentScrollY;
        const targetScrollY = Math.max(0, Math.round(top - headerHeight));

        window.scrollTo({
          top: targetScrollY,
          behavior: 'smooth',
        });

        if (typeof history !== 'undefined' && history.pushState) {
          history.pushState(null, '', '#' + id);
        }
      }
    };

    const el = document.getElementById(sectionId);
    if (el) {
      performScroll(sectionId);
    } else {
      this.router.navigate(['/'], { fragment: sectionId }).then(() => {
        setTimeout(() => {
          performScroll(sectionId);
        }, 120);
      });
    }
  }
}
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `<footer>
    <div class="foot container">
      <section>
        <a class="logo" routerLink="/"><img src="build4big-logo.webp" alt="Build4Big Technology Solutions logo" width="46" height="46" loading="lazy" decoding="async" /> Build4Big</a>
        <h2>Innovate Today<br />Build a Better Tomorrow</h2>
        <p>
          Build4Big is a full-stack website, mobile app, custom software &amp; AI
          automation company in Madurai, Tamil Nadu serving businesses across India.
        </p>
        <div class="social" aria-label="Service regions">Madurai • Tamil Nadu • India</div>
      </section>
      <section>
        <h3>Services &amp; Company</h3>
        <nav class="foot-nav" aria-label="Services and Company">
          <a routerLink="/">Home</a>
          <a routerLink="/about">About Us</a>
          <a routerLink="/services">All Services</a>
          <a routerLink="/web-development">Web Development</a>
          <a routerLink="/mobile-app-development">Mobile App Development</a>
          <a routerLink="/software-development">Software Development</a>
        </nav>
      </section>
      <section>
        <h3>AI, Regions &amp; Journal</h3>
        <nav class="foot-nav" aria-label="AI, Regions and Journal">
          <a routerLink="/ai-solutions">AI Solutions</a>
          <a routerLink="/automation-solutions">Automation Solutions</a>
          <a routerLink="/website-development-madurai">Madurai Web Development</a>
          <a routerLink="/website-development-tamil-nadu">Tamil Nadu Services</a>
          <a routerLink="/website-development-india">India Services</a>
          <a routerLink="/blog">Tech &amp; SEO Blog</a>
          <a routerLink="/contact">Contact Us</a>
        </nav>
      </section>
      <section>
        <h3>Contact Info</h3>
        <p>⌖ Theni Rd, Kalavasal, Madurai, Tamil Nadu 625010</p>
        <p><a href="tel:+919342597035">☎ +91 93425 97035</a></p>
        <p><a href="https://wa.me/919360004214" target="_blank" rel="noopener">◉ +91 93600 04214</a></p>
        <p><a href="mailto:info@build4big.com">✉ info@build4big.com</a></p>
        <p>◷ Mon – Sun: 9:00 AM – 5:00 PM</p>
      </section>
    </div>
    <div class="copyright container">
      © 2026 Build4Big. All rights reserved.
      <span>Privacy Policy　 Terms & Conditions</span>
    </div>
  </footer>`,
  styles: `
    footer {
      background: #080f2b;
      color: #eef1ff;
      padding-top: 64px;
    }
    .foot {
      display: grid;
      grid-template-columns: 2fr 1fr 1.3fr 1.3fr;
      gap: 40px;
    }
    .logo {
      font: 800 18px Manrope;
    }
    .logo b,
    .social {
      color: #6681ff;
    }
    .foot h2 {
      font-size: 22px;
      line-height: 1.35;
      margin: 20px 0 12px;
    }
    .foot h3 {
      margin: 3px 0 18px;
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
      letter-spacing: 0.3px;
    }
    .foot-nav {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .foot p,
    .foot-nav a,
    .foot section > a {
      display: inline-flex;
      align-items: center;
      min-height: 26px;
      padding: 3px 0;
      color: #b9c0dc;
      font-size: 13px;
      line-height: 1.5;
      margin: 0;
      width: fit-content;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .foot-nav a:hover,
    .foot section > a:hover { color: #ffffff; }
    .social {
      margin-top: 20px;
      font-size: 18px;
    }
    .copyright {
      border-top: 1px solid #ffffff17;
      margin-top: 48px;
      padding: 19px 24px;
      color: #aab2d3;
      font-size: 11px;
    }
    .copyright span {
      float: right;
    }
    @media (min-width: 1920px) {
      footer { padding-top: 80px; }
      .foot { gap: 56px; }
      .foot h2 { font-size: 26px; }
      .foot h3 { font-size: 16px; }
      .foot p, .foot-nav a, .foot section > a { font-size: 14.5px; }
      .copyright { font-size: 13px; padding: 24px 36px; }
    }
    @media (min-width: 2560px) {
      footer { padding-top: 100px; }
      .foot { gap: 72px; }
      .foot h2 { font-size: 30px; }
      .foot h3 { font-size: 18px; }
      .foot p, .foot-nav a, .foot section > a { font-size: 16px; }
      .copyright { font-size: 14.5px; padding: 28px 48px; }
    }
    @media (max-width: 960px) {
      .foot {
        grid-template-columns: repeat(2, 1fr);
        gap: 32px;
      }
    }
    @media (max-width: 580px) {
      .foot {
        grid-template-columns: 1fr;
        gap: 28px;
      }
      .foot section:first-child {
        grid-column: span 1;
      }
      .copyright span {
        float: none;
        display: block;
        margin-top: 8px;
      }
    }
  `,
})
export class FooterComponent {
  private router = inject(Router);

  scrollTo(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    const performScroll = (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        const headerEl = document.querySelector('app-header header, app-header, header');
        const headerHeight = headerEl ? (headerEl as HTMLElement).offsetHeight : 76;
        const extraGap = 8;
        const rect = el.getBoundingClientRect();
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const top = rect.top + currentScrollY;
        const targetScrollY = Math.max(0, Math.round(top - (headerHeight + extraGap)));

        window.scrollTo({
          top: targetScrollY,
          behavior: 'smooth',
        });

        if (typeof history !== 'undefined' && history.pushState) {
          history.pushState(null, '', '#' + id);
        }
      }
    };

    const el = document.getElementById(sectionId);
    if (el) {
      performScroll(sectionId);
    } else {
      this.router.navigate(['/'], { fragment: sectionId }).then(() => {
        setTimeout(() => {
          performScroll(sectionId);
        }, 120);
      });
    }
  }
}
@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, HeaderComponent],
  template: `<div class="hero">
    <app-header></app-header>
    <main class="hero-body container">
      <div class="copy">
        <div class="badge">● Innovate　•　Build　•　Grow</div>
        <h1>Transforming<br />Ideas into <em>Digital Reality</em></h1>
        <p>
          We are a startup software company helping businesses build modern
          digital products, websites, mobile apps, AI solutions and automation
          systems.
        </p>
        <div class="actions">
          <a routerLink="/contact" class="btn">Get Started　→</a
          ><button class="btn ghost">▷　Watch Video</button>
        </div>
      </div>
      <div class="product">
        <div class="orbit"></div>
        <div class="screen">
          <span>Build Smarter</span><b>Grow Faster</b>
          <div class="chart">▂ ▅ ▇</div>
        </div>
        <div class="mini top">
          ◈　Analytics<br /><small>+28.4% this month</small>
        </div>
        <div class="mini side">✦<br /><small>Smart automation</small></div>
      </div>
    </main>
    <div class="stats container">
      <div *ngFor="let s of stats">
        <b>{{ s[0] }}</b
        ><span>{{ s[1] }}</span>
      </div>
    </div>
  </div>`,
  styles: `
    :host { display: block; animation: pageEnter 0.42s cubic-bezier(0.22,1,0.36,1) both; }
    @keyframes pageEnter { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
    .hero {
      min-height: 650px;
      overflow: hidden;
      background: radial-gradient(
        circle at 73% 55%,
        #243e9f 0,
        #101c52 22%,
        #080f2b 57%
      );
      color: white;
    }
    .hero-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 490px;
      align-items: center;
    }
    .badge {
      font-size: 10px;
      color: #b9c9ff;
      background: #ffffff12;
      border-radius: 16px;
      padding: 7px 11px;
      width: max-content;
    }
    .copy h1 {
      font-size: 52px;
      line-height: 1.13;
      margin: 17px 0;
    }
    .copy em {
      font-style: normal;
      color: #4e6dff;
    }
    .copy p {
      font-size: 14px;
      line-height: 1.7;
      max-width: 475px;
      color: #d4daf2;
    }
    .actions {
      display: flex;
      gap: 13px;
      margin-top: 28px;
    }
    .product {
      height: 405px;
      position: relative;
    }
    .orbit {
      position: absolute;
      inset: 15px 10px 0;
      border: 1px solid #899fff2e;
      border-radius: 50%;
      transform: rotate(-25deg);
    }
    .screen {
      position: absolute;
      right: 35px;
      top: 133px;
      width: 275px;
      height: 185px;
      transform: rotate(-8deg);
      padding: 40px 30px;
      border-radius: 15px;
      background: linear-gradient(145deg, #f9faff, #d7ddff);
      box-shadow: -25px 25px 50px #02061688;
      color: #0a1130;
    }
    .screen span,
    .screen b {
      display: block;
      font-size: 15px;
    }
    .screen b {
      margin-top: 6px;
    }
    .chart {
      font-size: 42px;
      color: #4366fa;
      margin-top: 15px;
      letter-spacing: 8px;
    }
    .mini {
      position: absolute;
      background: #15245caa;
      backdrop-filter: blur(9px);
      border: 1px solid #6a81e466;
      border-radius: 12px;
      padding: 13px;
      font-size: 13px;
    }
    .mini small {
      color: #b7c5fb;
    }
    .top {
      right: 245px;
      top: 70px;
    }
    .side {
      right: 7px;
      bottom: 55px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      padding-bottom: 28px;
    }
    .stats b,
    .stats span {
      display: block;
    }
    .stats b {
      font: 800 25px Manrope;
    }
    .stats span {
      font-size: 11px;
      color: #c5cce6;
    }
    @media (max-width: 760px) {
      .hero {
        min-height: auto;
      }
      .hero-body {
        grid-template-columns: 1fr;
        padding-top: 44px;
      }
      .copy h1 {
        font-size: 40px;
      }
      .product {
        height: 310px;
        transform: scale(0.85);
        transform-origin: center;
      }
      .stats {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        padding-bottom: 35px;
      }
    }
    /* Hover + entrance animations */
    .copy .badge { animation: fadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both; }
    .copy h1     { animation: fadeUp 0.6s 0.12s cubic-bezier(0.22,1,0.36,1) both; }
    .copy p      { animation: fadeUp 0.55s 0.22s cubic-bezier(0.22,1,0.36,1) both; }
    .actions     { animation: fadeUp 0.5s 0.32s cubic-bezier(0.22,1,0.36,1) both; }
    @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:none} }
    .mini { transition: transform 0.25s ease, box-shadow 0.25s ease; }
    .mini:hover { transform: translateY(-4px); box-shadow: 0 12px 28px #06082055; }
    .orbit { animation: orbit-spin 20s linear infinite; }
    @keyframes orbit-spin { to { transform: rotate(360deg); } }
    .stats > div { transition: transform 0.2s ease; }
    .stats > div:hover { transform: translateY(-3px); }
    @media (prefers-reduced-motion: reduce) {
      .copy .badge,.copy h1,.copy p,.actions { animation: none; opacity: 1; }
      .mini, .orbit, .stats > div { animation: none; transition: none; }
    }
  `,
})
export class HomeComponent {
  stats = [
    ['50+', 'Happy Clients'],
    ['100+', 'Projects Delivered'],
    ['3+', 'Years of Vision'],
    ['24/7', 'Support'],
  ];
}
interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  iconType: 'cloud' | 'mobile' | 'web' | 'ai' | 'custom' | 'consulting' | 'design';
  bubbleBg: string;
  glowColor: string;
}

const serviceShowcaseList: ServiceCardItem[] = [
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Scalable, secure, and reliable cloud infrastructure.',
    iconType: 'cloud',
    bubbleBg: 'linear-gradient(135deg, #60a5fa, #2563eb)',
    glowColor: 'rgba(37, 99, 235, 0.35)',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description: 'Modern mobile applications for Android & iOS.',
    iconType: 'mobile',
    bubbleBg: 'linear-gradient(135deg, #c084fc, #7c3aed)',
    glowColor: 'rgba(124, 58, 237, 0.35)',
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'High-performance websites and web applications.',
    iconType: 'web',
    bubbleBg: 'linear-gradient(135deg, #38bdf8, #2563eb)',
    glowColor: 'rgba(37, 99, 235, 0.45)',
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    description: 'Intelligent solutions to automate and grow.',
    iconType: 'ai',
    bubbleBg: 'linear-gradient(135deg, #f472b6, #9333ea)',
    glowColor: 'rgba(147, 51, 234, 0.35)',
  },
  {
    id: 'custom',
    title: 'Custom Software Solutions',
    description: 'Tailored software to fit your business needs.',
    iconType: 'custom',
    bubbleBg: 'linear-gradient(135deg, #34d399, #059669)',
    glowColor: 'rgba(5, 150, 105, 0.35)',
  },
  {
    id: 'consulting',
    title: 'Digital Consulting',
    description: 'Strategic guidance for your digital transformation.',
    iconType: 'consulting',
    bubbleBg: 'linear-gradient(135deg, #fbbf24, #ea580c)',
    glowColor: 'rgba(234, 88, 12, 0.35)',
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    description: 'Modern, intuitive and engaging user experience design.',
    iconType: 'design',
    bubbleBg: 'linear-gradient(135deg, #818cf8, #4f46e5)',
    glowColor: 'rgba(79, 70, 229, 0.35)',
  },
];

const servicePillars = [
  {
    iconType: 'approach',
    title: 'Innovative Approach',
    subtitle: 'Fresh ideas, modern solutions',
  },
  {
    iconType: 'quality',
    title: 'Quality Driven',
    subtitle: 'Focused on long-term value',
  },
  {
    iconType: 'client',
    title: 'Client-Centric',
    subtitle: 'Your goals, our priority',
  },
  {
    iconType: 'future',
    title: 'Future Ready',
    subtitle: "Technology for what's next",
  },
];

@Component({
  selector: 'app-services-showcase',
  imports: [CommonModule],
  template: `
    <div #showcaseRoot class="services-showcase" [class.is-visible]="isVisible()">
      <!-- Ambient decorative orbs & background elements -->
      <div class="ambient-orb orb-tl" aria-hidden="true"></div>
      <div class="ambient-orb orb-tr" aria-hidden="true"></div>
      <div class="ambient-orb orb-bl" aria-hidden="true"></div>
      <div class="ambient-orb orb-br" aria-hidden="true"></div>
      <div class="mesh-network" aria-hidden="true"></div>

      <!-- Handwritten annotations & whimsical arrows -->
      <div class="scribble scribble-tl" aria-hidden="true">
        <div class="scribble-box">
          <span class="scribble-text">Your<br />Vision</span>
          <svg class="scribble-arrow" viewBox="0 0 70 70" fill="none">
            <path d="M54 12 C36 10 18 20 18 34 C18 44 28 48 36 40 C42 32 36 18 22 24 C10 30 8 48 6 62" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M1 52 L6 64 L16 58" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <div class="scribble scribble-tr" aria-hidden="true">
        <div class="scribble-box">
          <span class="scribble-text">Ideas<br />To Impact</span>
          <svg class="scribble-arrow" viewBox="0 0 85 35" fill="none">
            <path d="M8 24 Q45 30 74 12" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M60 7 L76 12 L65 22" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <div class="scribble scribble-br" aria-hidden="true">
        <div class="scribble-box">
          <span class="scribble-text">Solutions<br />For Tomorrow</span>
          <svg class="scribble-arrow" viewBox="0 0 65 65" fill="none">
            <path d="M12 52 Q35 40 52 14" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M38 12 L54 12 L54 28" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <!-- Section Header -->
      <div class="showcase-head container">
        <div class="services-pill-badge">OUR SERVICES</div>
        <h2 class="showcase-title">Complete <span class="gradient-text">Digital Solutions</span></h2>
        <p class="showcase-sub">
          We offer a wide range of technology services to help businesses turn ideas into powerful digital experiences.
        </p>
      </div>

      <!-- 3D Coverflow Carousel Stage -->
      <div
        class="stage-container"
        (mouseenter)="stopAutoplay()"
        (mouseleave)="startAutoplay()"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
      >
        <!-- Nav button left -->
        <button class="nav-arrow nav-prev" (click)="prev()" aria-label="Previous Service">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <!-- Coverflow track -->
        <div class="coverflow-stage">
          <article
            *ngFor="let card of servicesList; let i = index"
            class="service-card"
            [class.is-active]="isCenter(i)"
            [ngStyle]="getCardStyle(i)"
            (click)="selectCard(i)"
            [attr.aria-current]="isCenter(i) ? 'true' : null"
          >
            <!-- Card 3D Bubble Icon -->
            <div class="icon-bubble" [style.background]="card.bubbleBg" [style.box-shadow]="'0 14px 30px ' + card.glowColor">
              <ng-container [ngSwitch]="card.iconType">
                <!-- Cloud -->
                <svg *ngSwitchCase="'cloud'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path>
                </svg>
                <!-- Mobile -->
                <svg *ngSwitchCase="'mobile'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="14" height="20" x="5" y="2" rx="3" ry="3"></rect>
                  <path d="M12 18h.01"></path>
                </svg>
                <!-- Web (3D Glass Monitor) -->
                <div *ngSwitchCase="'web'" class="web-monitor-glyph">
                  <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="20" height="14" x="2" y="3" rx="2"></rect>
                    <line x1="8" x2="16" y1="21" y2="21"></line>
                    <line x1="12" x2="12" y1="17" y2="21"></line>
                    <polyline points="7 9 12 13 17 9" stroke-width="2"></polyline>
                  </svg>
                </div>
                <!-- AI & Automation -->
                <svg *ngSwitchCase="'ai'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.3 4.7 3.2 6 .3.2.5.6.5 1v2c0 .6.4 1 1 1h4.6c.6 0 1-.4 1-1v-2c0-.4.2-.8.5-1A7 7 0 0 0 12 2z"></path>
                  <path d="M9 22h6"></path>
                  <path d="M10 9a2 2 0 1 1 4 0c0 1.5-2 1.5-2 3"></path>
                </svg>
                <!-- Custom Software -->
                <svg *ngSwitchCase="'custom'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <!-- Digital Consulting -->
                <svg *ngSwitchCase="'consulting'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 3v18h18"></path>
                  <path d="m19 9-5 5-4-4-3 3"></path>
                  <circle cx="19" cy="9" r="1.5" fill="#fff"></circle>
                </svg>
                <!-- UI/UX Design -->
                <svg *ngSwitchCase="'design'" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="13.5" cy="6.5" r=".5" fill="#fff"></circle>
                  <circle cx="17.5" cy="10.5" r=".5" fill="#fff"></circle>
                  <circle cx="8.5" cy="7.5" r=".5" fill="#fff"></circle>
                  <circle cx="6.5" cy="12.5" r=".5" fill="#fff"></circle>
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2z"></path>
                </svg>
              </ng-container>
            </div>

            <!-- Card Content -->
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </article>
        </div>

        <!-- Nav button right -->
        <button class="nav-arrow nav-next" (click)="next()" aria-label="Next Service">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- Pagination Indicators -->
      <div class="carousel-indicators" role="tablist" aria-label="Service carousel slides">
        <button
          *ngFor="let s of servicesList; let i = index"
          type="button"
          role="tab"
          class="indicator-dot"
          [class.active]="i === activeIndex()"
          (click)="goTo(i)"
          [attr.aria-selected]="i === activeIndex()"
          [attr.aria-label]="'Go to ' + s.title"
        ></button>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
    }
    .services-showcase {
      position: relative;
      overflow: hidden;
      padding: 16px 16px 20px;
      background: radial-gradient(circle at 18% 20%, #eef5ff 0%, transparent 42%),
                  radial-gradient(circle at 82% 80%, #f5edff 0%, transparent 45%),
                  #f8faff;
      color: #080f2b;
      min-height: calc(100vh - 64px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    /* Ambient decorative orbs */
    .ambient-orb {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      z-index: 1;
    }
    .orb-tl {
      top: 30px;
      left: 18%;
      width: 18px;
      height: 18px;
      background: #3b82f6;
      opacity: 0.7;
      box-shadow: 0 0 25px #3b82f6;
      animation: floatOrb 6s ease-in-out infinite alternate;
    }
    .orb-tr {
      top: 140px;
      right: 5%;
      width: 26px;
      height: 26px;
      background: linear-gradient(135deg, #a855f7, #6366f1);
      opacity: 0.6;
      box-shadow: 0 0 35px #a855f7;
      animation: floatOrb 7s 1s ease-in-out infinite alternate-reverse;
    }
    .orb-bl {
      bottom: 120px;
      left: 3%;
      width: 12px;
      height: 12px;
      background: #8b5cf6;
      opacity: 0.6;
      animation: floatOrb 5s 2s ease-in-out infinite alternate;
    }
    .orb-br {
      bottom: 110px;
      right: 25%;
      width: 14px;
      height: 14px;
      background: #2563eb;
      opacity: 0.75;
      box-shadow: 0 0 20px #2563eb;
      animation: floatOrb 8s ease-in-out infinite alternate;
    }
    @keyframes floatOrb {
      0% { transform: translateY(0) scale(1); }
      100% { transform: translateY(-16px) scale(1.15); }
    }

    /* Handwritten scribble annotations */
    .scribble {
      position: absolute;
      z-index: 4;
      pointer-events: none;
      user-select: none;
    }
    .scribble-box {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
    }
    .scribble-text {
      font-family: 'Caveat', cursive, sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: #2563eb;
      line-height: 1.05;
      white-space: nowrap;
    }
    .scribble-tl {
      top: 85px;
      left: 3.5%;
      transform: rotate(-14deg);
    }
    .scribble-tl .scribble-arrow {
      width: 52px;
      height: 52px;
      margin-top: -6px;
      margin-left: 24px;
    }
    .scribble-tr {
      top: 65px;
      right: 6%;
      transform: rotate(-10deg);
    }
    .scribble-tr .scribble-arrow {
      width: 68px;
      height: 28px;
      margin-top: 4px;
    }
    .scribble-br {
      bottom: 80px;
      right: 4%;
      transform: rotate(-10deg);
    }
    .scribble-br .scribble-arrow {
      width: 48px;
      height: 48px;
      margin-top: 2px;
      margin-left: 16px;
    }

    /* Showcase Head */
    .showcase-head {
      text-align: center;
      max-width: 820px;
      margin: 0 auto 10px;
      position: relative;
      z-index: 3;
    }
    .services-pill-badge {
      display: inline-flex;
      align-items: center;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #2563eb;
      background: #eef4ff;
      border: 1.5px solid #c7d8fe;
      border-radius: 9999px;
      padding: 3px 14px;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.07);
      margin-bottom: 6px;
    }
    .showcase-title {
      font: 800 clamp(24px, 2.6vw, 34px)/1.15 Manrope, sans-serif;
      letter-spacing: -0.04em;
      margin: 0 0 6px;
      color: #0a1128;
    }
    .gradient-text {
      background: linear-gradient(135deg, #1d68ff 0%, #8b28f8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .showcase-sub {
      font-size: 12.5px;
      color: #55617d;
      line-height: 1.45;
      max-width: 540px;
      margin: 0 auto;
    }

    /* 3D Coverflow Stage */
    .stage-container {
      position: relative;
      width: 100%;
      max-width: 1240px;
      margin: 8px auto 4px;
      min-height: 310px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 0 16px;
      box-sizing: border-box;
    }
    .coverflow-stage {
      position: relative;
      flex: 1;
      width: 100%;
      height: 295px;
      perspective: 1200px;
      transform-style: preserve-3d;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: visible;
      order: 2;
    }

    /* Navigation Arrows: Left & Right with generous space */
    .nav-arrow {
      position: relative;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #2563eb;
      color: #fff;
      border: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 25;
      box-shadow: 0 6px 18px rgba(37, 99, 235, 0.35);
      transition: all 0.25s ease;
      animation: arrowSoftPulse 3.5s ease-in-out infinite;
    }
    @keyframes arrowSoftPulse {
      0%, 100% { box-shadow: 0 6px 18px rgba(37, 99, 235, 0.35); }
      50% { box-shadow: 0 8px 24px rgba(37, 99, 235, 0.55), 0 0 12px rgba(59, 130, 246, 0.35); }
    }
    .nav-arrow:hover {
      transform: scale(1.1);
      background: #1d4ed8;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.45);
    }
    .nav-prev {
      order: 1;
    }
    .nav-next {
      order: 3;
    }

    /* Service Card */
    .service-card {
      position: absolute;
      width: clamp(210px, 18vw, 250px);
      min-height: 250px;
      max-height: 275px;
      padding: 20px 16px;
      border-radius: 18px;
      background: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.95);
      box-shadow: 0 12px 30px rgba(22, 45, 96, 0.08);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      cursor: pointer;
      transform-style: preserve-3d;
      transition: transform 0.65s cubic-bezier(0.25, 1, 0.5, 1),
                  opacity 0.65s ease,
                  filter 0.65s ease,
                  box-shadow 0.65s ease;
      will-change: transform, opacity;
      user-select: none;
    }
    .service-card.is-active {
      box-shadow: 0 28px 56px -12px rgba(37, 99, 235, 0.32),
                  0 0 28px rgba(59, 130, 246, 0.22),
                  0 0 0 1.5px rgba(255, 255, 255, 0.95) inset;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8ff 100%);
      cursor: default;
    }

    /* Icon Bubble */
    .icon-bubble {
      width: 48px;
      height: 48px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 10px;
      transform: translateZ(20px);
      transition: all 0.35s ease;
    }
    .service-card.is-active .icon-bubble {
      width: 56px;
      height: 56px;
      border-radius: 18px;
      transform: translateZ(32px) translateY(-2px);
      animation: bubbleFloat 3.2s ease-in-out infinite;
    }
    @keyframes bubbleFloat {
      0%, 100% { transform: translateZ(32px) translateY(-2px) scale(1); filter: drop-shadow(0 4px 12px rgba(37, 99, 235, 0.35)); }
      50% { transform: translateZ(36px) translateY(-6px) scale(1.05); filter: drop-shadow(0 8px 20px rgba(37, 99, 235, 0.55)); }
    }

    /* Card Typography */
    .service-card h3 {
      font: 800 16.5px/1.2 Manrope, sans-serif;
      color: #081236;
      margin: 0 0 6px;
      transform: translateZ(16px);
      transition: font-size 0.3s ease;
    }
    .service-card.is-active h3 {
      font-size: 18px;
      transform: translateZ(22px);
    }
    .service-card p {
      font-size: 12px;
      line-height: 1.45;
      color: #63708f;
      margin: 0;
      max-width: 205px;
      transform: translateZ(12px);
    }

    /* Indicators */
    .carousel-indicators {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin-top: 8px;
      margin-bottom: 24px;
      position: relative;
      z-index: 5;
    }
    .indicator-dot {
      width: 7px;
      height: 7px;
      box-sizing: content-box;
      padding: 9px;
      margin: -9px 0;
      background-clip: content-box;
      border-radius: 9999px;
      border: 0;
      background-color: #94a3b8;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
    }
    .indicator-dot.active {
      width: 22px;
      border-radius: 9999px;
      background-color: #2563eb;
      box-shadow: none;
    }

    /* Bottom Pillars Bar */
    .pillars-container {
      position: relative;
      z-index: 5;
    }
    .pillars-strip {
      max-width: 1120px;
      margin: 0 auto;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(220, 232, 255, 0.9);
      border-radius: 20px;
      box-shadow: 0 12px 30px rgba(25, 52, 114, 0.05);
      padding: 14px 24px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      align-items: center;
      gap: 16px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .pillars-strip:hover {
      box-shadow: 0 16px 36px rgba(25, 52, 114, 0.08);
    }
    .pillar-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 2px 8px;
    }
    .pillar-item:not(:last-child) {
      border-right: 1px solid #e3ebfa;
    }
    .pillar-icon-box {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #eff6ff;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2563eb;
      flex-shrink: 0;
      box-shadow: 0 3px 10px rgba(37, 99, 235, 0.1);
      transition: transform 0.25s ease;
    }
    .pillar-item:hover .pillar-icon-box {
      transform: scale(1.08);
      background: #dbeafe;
    }
    .pillar-text h4 {
      font: 800 14px Manrope, sans-serif;
      color: #081236;
      margin: 0 0 2px;
    }
    .pillar-text p {
      font-size: 11px;
      color: #626e8c;
      margin: 0;
      line-height: 1.3;
    }

    /* Scroll reveal animations */
    .showcase-head, .stage-container, .carousel-indicators, .pillars-strip {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .is-visible .showcase-head {
      opacity: 1;
      transform: none;
    }
    .is-visible .stage-container {
      opacity: 1;
      transform: none;
      transition-delay: 0.1s;
    }
    .is-visible .carousel-indicators {
      opacity: 1;
      transform: none;
      transition-delay: 0.16s;
    }
    .is-visible .pillars-strip {
      opacity: 1;
      transform: none;
      transition-delay: 0.22s;
    }

    /* Responsive adjustments */
    @media (min-width: 1440px) {
      .stage-container { max-width: 1400px; }
      .pillars-strip { max-width: 1360px; }
    }
    @media (min-width: 1680px) {
      .stage-container { max-width: 1620px; }
      .pillars-strip { max-width: 1540px; }
    }
    @media (min-width: 1920px) {
      .services-showcase { padding: 40px 36px 50px; }
      .showcase-head { margin-bottom: 16px; }
      .showcase-title { font-size: 40px; }
      .showcase-sub { font-size: 15px; max-width: 660px; }
      .stage-container { max-width: 1840px; min-height: 380px; margin: 18px auto; }
      .coverflow-stage { height: 360px; }
      .service-card { width: 300px; min-height: 300px; max-height: 340px; padding: 26px 22px; border-radius: 24px; }
      .service-card h3 { font-size: 21px; }
      .service-card p { font-size: 14px; }
      .service-card .icon-bubble { width: 60px; height: 60px; font-size: 28px; }
      .nav-arrow { width: 54px; height: 54px; }
      .pillars-strip { max-width: 1720px; padding: 20px 36px; border-radius: 26px; }
      .pillar-text h4 { font-size: 16px; }
      .pillar-text p { font-size: 12.5px; }
    }
    @media (min-width: 2400px) {
      .services-showcase { padding: 50px 60px 64px; }
      .showcase-head { margin-bottom: 22px; }
      .showcase-title { font-size: 48px; }
      .showcase-sub { font-size: 17px; max-width: 800px; }
      .stage-container { width: 92%; max-width: 2360px; min-height: 440px; margin: 24px auto; }
      .coverflow-stage { height: 420px; }
      .service-card { width: 340px; min-height: 350px; max-height: 400px; padding: 32px 26px; border-radius: 28px; }
      .service-card h3 { font-size: 24px; }
      .service-card p { font-size: 15.5px; }
      .service-card .icon-bubble { width: 70px; height: 70px; font-size: 34px; }
      .nav-arrow { width: 62px; height: 62px; }
      .pillars-strip { width: 92%; max-width: 2100px; padding: 24px 44px; border-radius: 30px; }
      .pillar-text h4 { font-size: 18px; }
      .pillar-text p { font-size: 14px; }
    }
    @media (min-width: 2800px) {
      .services-showcase { padding: 60px 72px 76px; }
      .showcase-head { margin-bottom: 26px; }
      .showcase-title { font-size: 54px; }
      .showcase-sub { font-size: 19px; max-width: 900px; }
      .stage-container { width: 90%; max-width: 2640px; min-height: 480px; margin: 28px auto; }
      .coverflow-stage { height: 460px; }
      .service-card { width: 380px; min-height: 380px; max-height: 440px; padding: 36px 30px; border-radius: 32px; }
      .service-card h3 { font-size: 27px; }
      .service-card p { font-size: 17px; }
      .service-card .icon-bubble { width: 78px; height: 78px; font-size: 38px; }
      .nav-arrow { width: 68px; height: 68px; }
      .pillars-strip { width: 90%; max-width: 2360px; padding: 28px 52px; border-radius: 34px; }
      .pillar-text h4 { font-size: 20px; }
      .pillar-text p { font-size: 15.5px; }
    }
    @media (max-width: 1040px) {
      .services-showcase {
        min-height: auto;
        padding: 28px 14px 36px;
      }
      .scribble-tl { left: 1%; }
      .scribble-tr { right: 2%; }
      .scribble-br { right: 1%; }
      .pillars-strip {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
        padding: 16px 20px;
      }
      .pillar-item:nth-child(2) {
        border-right: none;
      }
    }
    @media (max-width: 768px) {
      .scribble {
        display: none;
      }
      .services-showcase {
        padding: 24px 10px 36px;
        min-height: auto;
      }
      .stage-container {
        padding: 0 6px;
        gap: 6px;
        min-height: 280px;
      }
      .coverflow-stage {
        height: 280px;
      }
      .service-card {
        width: clamp(210px, 68vw, 260px);
        min-height: 240px;
        max-height: 265px;
        padding: 18px 14px 16px;
      }
      .nav-arrow {
        width: 38px;
        height: 38px;
      }
      .pillars-strip {
        grid-template-columns: 1fr;
        gap: 10px;
        padding: 14px;
      }
      .pillar-item:not(:last-child) {
        border-right: none;
        border-bottom: 1px solid #e3ebfa;
        padding-bottom: 10px;
      }
    }
    @media (max-width: 480px) {
      .services-showcase {
        padding: 20px 8px 30px;
      }
      .showcase-title {
        font-size: clamp(20px, 6vw, 24px);
      }
      .stage-container {
        padding: 0 4px;
        gap: 4px;
        min-height: 260px;
      }
      .coverflow-stage {
        height: 260px;
      }
      .service-card {
        width: clamp(190px, 64vw, 230px);
        min-height: 225px;
        max-height: 250px;
        padding: 14px 10px 12px;
      }
      .service-card h3 {
        font-size: 15px;
      }
      .service-card p {
        font-size: 11px;
        line-height: 1.35;
      }
      .nav-arrow {
        width: 34px;
        height: 34px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .showcase-head, .stage-container, .carousel-indicators, .pillars-strip {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
      .service-card {
        transition: none !important;
      }
      .ambient-orb {
        animation: none !important;
      }
    }
  `,
})
export class ServicesShowcaseComponent implements AfterViewInit, OnDestroy {
  @ViewChild('showcaseRoot') showcaseRoot?: ElementRef<HTMLElement>;
  isVisible = signal(true);
  activeIndex = signal(2); // Starts on Web Development (index 2), matching the screenshot!
  servicesList = serviceShowcaseList;
  pillars = servicePillars;

  private autoplayTimer: any = null;
  private observer?: IntersectionObserver;
  private touchStartX = 0;

  ngAfterViewInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    this.observer?.disconnect();
  }

  getOffset(index: number): number {
    let offset = index - this.activeIndex();
    const total = this.servicesList.length;
    while (offset > total / 2) offset -= total;
    while (offset < -total / 2) offset += total;
    return offset;
  }

  isCenter(index: number): boolean {
    return this.getOffset(index) === 0;
  }

  getCardStyle(index: number): { [key: string]: string | number } {
    const offset = this.getOffset(index);
    let translateX = 0;
    let translateZ = 0;
    let scale = 1;
    let rotateY = 0;
    let opacity = 1;
    let zIndex = 1;
    let filter = 'none';
    let pointerEvents = 'auto';

    if (offset === 0) {
      translateX = 0;
      translateZ = 55;
      scale = 1.08;
      rotateY = 0;
      opacity = 1;
      zIndex = 14;
      filter = 'none';
    } else if (offset === -1) {
      translateX = -68;
      translateZ = 12;
      scale = 0.88;
      rotateY = 16;
      opacity = 0.94;
      zIndex = 9;
      filter = 'none';
    } else if (offset === 1) {
      translateX = 68;
      translateZ = 12;
      scale = 0.88;
      rotateY = -16;
      opacity = 0.94;
      zIndex = 9;
      filter = 'none';
    } else if (offset === -2) {
      translateX = -128;
      translateZ = -45;
      scale = 0.74;
      rotateY = 28;
      opacity = 0.76;
      zIndex = 6;
      filter = 'blur(0.3px)';
    } else if (offset === 2) {
      translateX = 128;
      translateZ = -45;
      scale = 0.74;
      rotateY = -28;
      opacity = 0.76;
      zIndex = 6;
      filter = 'blur(0.3px)';
    } else if (offset === -3) {
      translateX = -175;
      translateZ = -95;
      scale = 0.62;
      rotateY = 36;
      opacity = 0.42;
      zIndex = 3;
      filter = 'blur(1.2px)';
    } else if (offset === 3) {
      translateX = 175;
      translateZ = -95;
      scale = 0.62;
      rotateY = -36;
      opacity = 0.42;
      zIndex = 3;
      filter = 'blur(1.2px)';
    } else {
      translateX = offset > 0 ? 210 : -210;
      translateZ = -170;
      scale = 0.5;
      opacity = 0;
      zIndex = 1;
      filter = 'blur(2px)';
      pointerEvents = 'none';
    }

    return {
      transform: `translate3d(${translateX}%, 0, ${translateZ}px) scale(${scale}) rotateY(${rotateY}deg)`,
      opacity,
      'z-index': zIndex,
      filter,
      'pointer-events': pointerEvents,
    };
  }

  prev(): void {
    const total = this.servicesList.length;
    this.activeIndex.update((i) => (i - 1 + total) % total);
  }

  next(): void {
    const total = this.servicesList.length;
    this.activeIndex.update((i) => (i + 1) % total);
  }

  goTo(index: number): void {
    this.activeIndex.set(index);
  }

  selectCard(index: number): void {
    if (!this.isCenter(index)) {
      this.activeIndex.set(index);
    }
  }

  startAutoplay(): void {
    this.stopAutoplay();
    this.autoplayTimer = setInterval(() => {
      this.next();
    }, 3000);
  }

  stopAutoplay(): void {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  onTouchStart(e: TouchEvent): void {
    this.stopAutoplay();
    if (e.changedTouches.length > 0) {
      this.touchStartX = e.changedTouches[0].screenX;
    }
  }

  onTouchEnd(e: TouchEvent): void {
    if (e.changedTouches.length > 0) {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - this.touchStartX;
      if (diff > 45) {
        this.prev();
      } else if (diff < -45) {
        this.next();
      }
    }
    this.startAutoplay();
  }
}

@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent, ServicesShowcaseComponent],
  template: `
    <app-header></app-header>
    <main class="services-page-wrap">
      <app-services-showcase></app-services-showcase>
      <section class="services-cta-banner container">
        <div class="cta-inner">
          <div class="cta-copy">
            <h3>Have a project in mind?</h3>
            <p>Let's build something extraordinary together.</p>
          </div>
          <a routerLink="/contact" class="btn cta-btn">Get in Touch　→</a>
        </div>
      </section>
    </main>
    <app-footer></app-footer>
  `,
  styles: `
    .services-page-wrap {
      padding-top: 10px;
      padding-bottom: 70px;
      min-height: 80vh;
      background: #f8faff;
    }
    .services-cta-banner {
      margin-top: 45px;
      max-width: 1080px;
    }
    .cta-inner {
      background: linear-gradient(110deg, #081132, #17327f);
      color: #fff;
      padding: 36px 44px;
      border-radius: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 20px 48px rgba(8, 17, 50, 0.16);
    }
    .cta-copy h3 {
      font: 800 25px Manrope, sans-serif;
      margin: 0 0 6px;
    }
    .cta-copy p {
      color: #b7c8fb;
      margin: 0;
      font-size: 15px;
    }
    .cta-btn {
      background: #2563eb;
      padding: 15px 30px;
      font-size: 14px;
      border-radius: 12px;
      white-space: nowrap;
    }
    .cta-btn:hover {
      background: #1d4ed8;
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(37, 99, 235, 0.4);
    }
    @media (max-width: 680px) {
      .cta-inner {
        flex-direction: column;
        align-items: flex-start;
        gap: 20px;
        padding: 26px 22px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      :host { animation: none !important; }
    }
  `,
})
export class ServicesComponent {}

interface AutomationNode {
  id: string;
  name: string;
  category: string;
  description: string;
  angle: number; // 0, 60, 120, 180, 240, 300
  color: string;
  glowColor: string;
  iconBg: string;
}

const AUTOMATION_NODES: AutomationNode[] = [
  {
    id: 'social',
    name: 'Social Media Automation',
    category: 'Social Channels',
    description: 'Auto reply, DM automation, comment management',
    angle: 0,
    color: '#e1306c',
    glowColor: 'rgba(225, 48, 108, 0.45)',
    iconBg: '#fdf2f8',
  },
  {
    id: 'chatbot',
    name: 'AI Chatbot Solution',
    category: 'Support & Sales',
    description: 'Intelligent chatbots for support, sales and engagement',
    angle: 60,
    color: '#8b5cf6',
    glowColor: 'rgba(139, 92, 246, 0.45)',
    iconBg: '#f5f3ff',
  },
  {
    id: 'document',
    name: 'Document Automation',
    category: 'Paperless Docs',
    description: 'Auto-generate, process and manage documents',
    angle: 120,
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    iconBg: '#faf5ff',
  },
  {
    id: 'business',
    name: 'Business Process Automation',
    category: 'Operations',
    description: 'Streamline operations and increase productivity',
    angle: 180,
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    iconBg: '#ecfdf5',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Automation',
    category: 'Online Commerce',
    description: 'Automate orders, inventory and customer updates',
    angle: 240,
    color: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.45)',
    iconBg: '#fff7ed',
  },
  {
    id: 'cloud',
    name: 'Cloud Automation',
    category: 'Infrastructure',
    description: 'Automate cloud infrastructure and deployments',
    angle: 300,
    color: '#0284c7',
    glowColor: 'rgba(2, 132, 199, 0.45)',
    iconBg: '#f0f9ff',
  },
];

@Component({
  selector: 'app-solutions-showcase',
  imports: [CommonModule],
  template: `
    <div class="solutions-showcase-section">
      <!-- Ambient background glow -->
      <div class="ambient-glow glow-blue" aria-hidden="true"></div>
      <div class="ambient-glow glow-purple" aria-hidden="true"></div>
      <div class="ambient-glow glow-mint" aria-hidden="true"></div>

      <div class="container sol-main-container">
        <!-- Section Header matching Services style -->
        <div class="sol-showcase-head">
          <div class="sol-pill-badge">AI SOLUTIONS</div>
          <h2 class="sol-showcase-title">Complete <span class="sol-gradient-text">AI Solutions</span></h2>
          <p class="sol-showcase-sub">
            We offer a wide range of AI & automation services to help businesses turn ideas into powerful digital experiences.
          </p>
        </div>

        <!-- 3-Column Layout: Left Cards | Center Orbital Stage | Right Cards -->
        <div class="sol-ecosystem-row">
          <!-- LEFT SIDE: 3 Cards (Cloud, E-commerce, Business Process) -->
          <div class="sol-cards-col sol-left-col">
            <div
              *ngFor="let card of leftCards"
              class="sol-feature-card"
              [class.is-active]="hoveredId() === card.id"
              [style.--card-accent]="card.color"
              [style.--card-glow]="card.glowColor"
              (mouseenter)="onCardHover(card.id)"
              (mouseleave)="onCardLeave()"
            >
              <div class="card-icon-squircle" [style.background]="card.iconBg" [style.color]="card.color">
                <!-- Icon based on card.id -->
                <ng-container [ngSwitch]="card.id">
                  <!-- Cloud -->
                  <svg *ngSwitchCase="'cloud'" viewBox="0 0 32 32" class="card-svg">
                    <path d="M8 22a6 6 0 0 1 0-12 7.5 7.5 0 0 1 14.5-2.5A6.5 6.5 0 0 1 25 22H8z" fill="#0284c7" />
                  </svg>
                  <!-- E-commerce -->
                  <svg *ngSwitchCase="'ecommerce'" viewBox="0 0 32 32" class="card-svg">
                    <path d="M4 6h3l3.5 13a2 2 0 0 0 2 1.5h10a2 2 0 0 0 2-1.5l2.8-7.5H8.5" fill="none" stroke="#f97316" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                    <circle cx="13" cy="24" r="2.2" fill="#f97316" />
                    <circle cx="22" cy="24" r="2.2" fill="#f97316" />
                  </svg>
                  <!-- Business Process -->
                  <svg *ngSwitchCase="'business'" viewBox="0 0 32 32" class="card-svg">
                    <rect x="6" y="18" width="4.5" height="9" rx="1.5" fill="#10b981" />
                    <rect x="13.5" y="12" width="4.5" height="15" rx="1.5" fill="#10b981" />
                    <rect x="21" y="7" width="4.5" height="20" rx="1.5" fill="#10b981" />
                    <path d="M7 14 L14 8 L19 12 L25 5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M22 5h3v3" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </ng-container>
              </div>
              <div class="card-copy-wrap">
                <h3 class="card-heading">{{ card.name }}</h3>
                <p class="card-desc">{{ card.description }}</p>
              </div>
              <a href="#contact" class="card-chevron-btn" [attr.aria-label]="'Learn more about ' + card.name">
                <span class="chevron-glyph">›</span>
              </a>
            </div>
          </div>

          <!-- CENTER: Orbital System (Fixed Hub + 6 Orbiting Nodes) -->
          <div
            class="sol-orbital-col"
            (mouseenter)="isPaused.set(true)"
            (mouseleave)="isPaused.set(false)"
          >
            <div class="orbital-stage">
              <!-- Ambient soft aura behind stage -->
              <div class="stage-aura-blur" aria-hidden="true"></div>

              <!-- Central Fixed AI Automation Hub (DOES NOT ROTATE) -->
              <div class="center-ai-core">
                <div class="center-pulse-ring ring-1"></div>
                <div class="center-pulse-ring ring-2"></div>
                <div class="center-core-body">
                  <!-- Cute Robot Avatar -->
                  <div class="robot-avatar-wrap">
                    <svg viewBox="0 0 100 80" class="robot-svg">
                      <circle cx="50" cy="8" r="5" fill="#00e5ff" class="antenna-glow" />
                      <rect x="48" y="12" width="4" height="10" rx="2" fill="#7dd3fc" />
                      <rect x="14" y="32" width="8" height="18" rx="4" fill="#0ea5e9" />
                      <rect x="78" y="32" width="8" height="18" rx="4" fill="#0ea5e9" />
                      <rect x="20" y="20" width="60" height="42" rx="18" fill="#ffffff" stroke="#38bdf8" stroke-width="2.5" />
                      <rect x="26" y="27" width="48" height="28" rx="13" fill="#061849" />
                      <ellipse cx="38" cy="41" rx="6" ry="7" fill="#00e5ff" class="robot-eye" />
                      <ellipse cx="62" cy="41" rx="6" ry="7" fill="#00e5ff" class="robot-eye" />
                      <circle cx="36" cy="39" r="2" fill="#ffffff" />
                      <circle cx="60" cy="39" r="2" fill="#ffffff" />
                      <path d="M44 48 Q50 52 56 48" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" fill="none" />
                    </svg>
                  </div>
                  <div class="core-text-group">
                    <span class="core-ai-text">AI</span>
                    <span class="core-auto-text">Automation</span>
                    <span class="core-infinity-glyph">∞</span>
                  </div>
                </div>
              </div>

              <!-- Continuous Rotating Orbital Track (360° rotation) -->
              <div class="orbit-rotator" [class.is-paused]="isPaused()">
                <!-- SVG Canvas with Dashed Rings and Connecting Rays -->
                <svg class="orbit-rays-canvas" viewBox="0 0 520 520">
                  <circle cx="260" cy="260" r="195" class="orbit-dashed-track" />
                  <circle cx="260" cy="260" r="130" class="orbit-sub-track" />
                  <ng-container *ngFor="let node of nodes">
                    <line
                      [attr.x1]="260"
                      [attr.y1]="260"
                      [attr.x2]="getRayX(node.angle, 195)"
                      [attr.y2]="getRayY(node.angle, 195)"
                      [attr.stroke]="node.color"
                      stroke-width="1.8"
                      stroke-dasharray="4 4"
                      class="ray-line"
                    />
                    <circle
                      [attr.cx]="getRayX(node.angle, 195)"
                      [attr.cy]="getRayY(node.angle, 195)"
                      r="4.5"
                      [attr.fill]="node.color"
                      class="ray-dot"
                    />
                  </ng-container>
                </svg>

                <!-- 6 Orbiting Automation Nodes -->
                <div
                  *ngFor="let node of nodes"
                  class="orbit-node-slot"
                  [style.--node-angle]="node.angle + 'deg'"
                >
                  <!-- Counter-rotation keeps icons and labels upright while orbiting -->
                  <div class="counter-rotate-wrap" [class.is-paused]="isPaused()">
                    <div
                      class="orbit-pod-bubble"
                      [class.is-hovered]="hoveredId() === node.id"
                      (mouseenter)="onNodeHover(node.id)"
                      (mouseleave)="onNodeLeave()"
                      [style.--node-color]="node.color"
                      [style.--node-glow]="node.glowColor"
                    >
                      <div class="pod-icon-wrap">
                        <!-- Icon per node -->
                        <ng-container [ngSwitch]="node.id">
                          <!-- Social Media / Instagram -->
                          <svg *ngSwitchCase="'social'" viewBox="0 0 32 32" class="pod-svg">
                            <defs>
                              <linearGradient id="smGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                <stop offset="0%" stop-color="#ffb900" />
                                <stop offset="35%" stop-color="#ff0040" />
                                <stop offset="70%" stop-color="#d300c5" />
                                <stop offset="100%" stop-color="#7638fa" />
                              </linearGradient>
                            </defs>
                            <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#smGrad)" />
                            <rect x="7" y="7" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2" />
                            <circle cx="16" cy="16" r="4.2" fill="none" stroke="#fff" stroke-width="2" />
                            <circle cx="21" cy="11" r="1.2" fill="#fff" />
                          </svg>

                          <!-- AI Chatbot -->
                          <svg *ngSwitchCase="'chatbot'" viewBox="0 0 32 32" class="pod-svg">
                            <rect x="4" y="9" width="18" height="14" rx="5" fill="#8b5cf6" />
                            <circle cx="9" cy="15" r="2" fill="#fff" />
                            <circle cx="17" cy="15" r="2" fill="#fff" />
                            <path d="M10 19 Q13 21 16 19" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" />
                            <circle cx="13" cy="5" r="1.8" fill="#a78bfa" />
                            <rect x="12" y="6" width="2" height="3" fill="#a78bfa" />
                            <rect x="23" y="10" width="8" height="6" rx="2" fill="#8b5cf6" />
                            <circle cx="25.5" cy="13" r="0.8" fill="#fff" />
                            <circle cx="27" cy="13" r="0.8" fill="#fff" />
                            <circle cx="28.5" cy="13" r="0.8" fill="#fff" />
                          </svg>

                          <!-- Document -->
                          <svg *ngSwitchCase="'document'" viewBox="0 0 32 32" class="pod-svg">
                            <path d="M7 4h12l6 6v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#a855f7" />
                            <polygon points="19,4 19,10 25,10" fill="#f5d0fe" />
                            <line x1="10" y1="15" x2="20" y2="15" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                            <line x1="10" y1="19" x2="20" y2="19" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                            <line x1="10" y1="23" x2="16" y2="23" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                          </svg>

                          <!-- Business Process -->
                          <svg *ngSwitchCase="'business'" viewBox="0 0 32 32" class="pod-svg">
                            <rect x="6" y="18" width="4.5" height="9" rx="1.5" fill="#10b981" />
                            <rect x="13.5" y="12" width="4.5" height="15" rx="1.5" fill="#10b981" />
                            <rect x="21" y="7" width="4.5" height="20" rx="1.5" fill="#10b981" />
                            <path d="M7 14 L14 8 L19 12 L25 5" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M22 5h3v3" fill="none" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                          </svg>

                          <!-- E-commerce -->
                          <svg *ngSwitchCase="'ecommerce'" viewBox="0 0 32 32" class="pod-svg">
                            <path d="M4 6h3l3.5 13a2 2 0 0 0 2 1.5h10a2 2 0 0 0 2-1.5l2.8-7.5H8.5" fill="none" stroke="#f97316" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                            <circle cx="13" cy="24" r="2.2" fill="#f97316" />
                            <circle cx="22" cy="24" r="2.2" fill="#f97316" />
                          </svg>

                          <!-- Cloud -->
                          <svg *ngSwitchCase="'cloud'" viewBox="0 0 32 32" class="pod-svg">
                            <path d="M8 22a6 6 0 0 1 0-12 7.5 7.5 0 0 1 14.5-2.5A6.5 6.5 0 0 1 25 22H8z" fill="#0284c7" />
                          </svg>
                        </ng-container>
                      </div>
                      <span class="pod-label">{{ node.name }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT SIDE: 3 Cards (Social Media, AI Chatbot, Document) -->
          <div class="sol-cards-col sol-right-col">
            <div
              *ngFor="let card of rightCards"
              class="sol-feature-card"
              [class.is-active]="hoveredId() === card.id"
              [style.--card-accent]="card.color"
              [style.--card-glow]="card.glowColor"
              (mouseenter)="onCardHover(card.id)"
              (mouseleave)="onCardLeave()"
            >
              <div class="card-icon-squircle" [style.background]="card.iconBg" [style.color]="card.color">
                <ng-container [ngSwitch]="card.id">
                  <!-- Social Media -->
                  <svg *ngSwitchCase="'social'" viewBox="0 0 32 32" class="card-svg">
                    <defs>
                      <linearGradient id="smGradR" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#ffb900" />
                        <stop offset="35%" stop-color="#ff0040" />
                        <stop offset="70%" stop-color="#d300c5" />
                        <stop offset="100%" stop-color="#7638fa" />
                      </linearGradient>
                    </defs>
                    <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#smGradR)" />
                    <rect x="7" y="7" width="18" height="18" rx="5" fill="none" stroke="#fff" stroke-width="2" />
                    <circle cx="16" cy="16" r="4.2" fill="none" stroke="#fff" stroke-width="2" />
                    <circle cx="21" cy="11" r="1.2" fill="#fff" />
                  </svg>
                  <!-- AI Chatbot -->
                  <svg *ngSwitchCase="'chatbot'" viewBox="0 0 32 32" class="card-svg">
                    <rect x="4" y="9" width="18" height="14" rx="5" fill="#8b5cf6" />
                    <circle cx="9" cy="15" r="2" fill="#fff" />
                    <circle cx="17" cy="15" r="2" fill="#fff" />
                    <path d="M10 19 Q13 21 16 19" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" />
                    <circle cx="13" cy="5" r="1.8" fill="#a78bfa" />
                    <rect x="12" y="6" width="2" height="3" fill="#a78bfa" />
                    <rect x="23" y="10" width="8" height="6" rx="2" fill="#8b5cf6" />
                    <circle cx="25.5" cy="13" r="0.8" fill="#fff" />
                    <circle cx="27" cy="13" r="0.8" fill="#fff" />
                    <circle cx="28.5" cy="13" r="0.8" fill="#fff" />
                  </svg>
                  <!-- Document -->
                  <svg *ngSwitchCase="'document'" viewBox="0 0 32 32" class="card-svg">
                    <path d="M7 4h12l6 6v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#a855f7" />
                    <polygon points="19,4 19,10 25,10" fill="#f5d0fe" />
                    <line x1="10" y1="15" x2="20" y2="15" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                    <line x1="10" y1="19" x2="20" y2="19" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                    <line x1="10" y1="23" x2="16" y2="23" stroke="#fff" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </ng-container>
              </div>
              <div class="card-copy-wrap">
                <h3 class="card-heading">{{ card.name }}</h3>
                <p class="card-desc">{{ card.description }}</p>
              </div>
              <a href="#contact" class="card-chevron-btn" [attr.aria-label]="'Learn more about ' + card.name">
                <span class="chevron-glyph">›</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .solutions-showcase-section {
      position: relative;
      padding: 14px 0 16px 0;
      overflow: hidden;
      min-height: calc(100vh - 64px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }

    /* Ambient background lighting */
    .ambient-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
      z-index: 0;
      opacity: 0.55;
    }
    .glow-blue {
      top: 5%;
      left: 10%;
      width: 480px;
      height: 480px;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 70%);
    }
    .glow-purple {
      top: 30%;
      right: 5%;
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, transparent 70%);
    }
    .glow-mint {
      bottom: 10%;
      left: 30%;
      width: 460px;
      height: 460px;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, transparent 70%);
    }

    .sol-main-container {
      position: relative;
      z-index: 1;
      max-width: 1260px;
      margin: 0 auto;
      padding: 0 24px;
      width: 100%;
      box-sizing: border-box;
    }

    /* Showcase Head matching Services design */
    .sol-showcase-head {
      text-align: center;
      max-width: 820px;
      margin: 0 auto 10px;
      position: relative;
      z-index: 3;
    }
    .sol-pill-badge {
      display: inline-flex;
      align-items: center;
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #2563eb;
      background: #eef4ff;
      border: 1.5px solid #c7d8fe;
      border-radius: 9999px;
      padding: 3px 12px;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.07);
      margin-bottom: 4px;
    }
    .sol-showcase-title {
      font: 800 clamp(22px, 2.3vw, 29px)/1.12 'Manrope', sans-serif;
      letter-spacing: -0.04em;
      margin: 0 0 4px;
      color: #0a1128;
    }
    .sol-gradient-text {
      background: linear-gradient(135deg, #1d68ff 0%, #8b28f8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: inline-block;
    }
    .sol-showcase-sub {
      font-size: 12px;
      color: #55617d;
      line-height: 1.4;
      max-width: 520px;
      margin: 0 auto;
    }

    /* 3-Column Ecosystem Layout */
    .sol-ecosystem-row {
      display: grid;
      grid-template-columns: 260px 380px 260px;
      gap: 20px;
      align-items: center;
      justify-content: center;
      width: 100%;
    }

    /* Side Cards Column */
    .sol-cards-col {
      display: flex;
      flex-direction: column;
      gap: 10px;
      justify-content: center;
    }

    /* Horizontal Card Item matching image */
    .sol-feature-card {
      background: #ffffff;
      border: 1px solid rgba(226, 232, 240, 0.95);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
      transform-style: preserve-3d;
      transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
      cursor: pointer;
      position: relative;
    }
    .sol-col-left .sol-feature-card {
      transform: perspective(700px) rotateY(4deg);
    }
    .sol-col-right .sol-feature-card {
      transform: perspective(700px) rotateY(-4deg);
    }
    .sol-col-left .sol-feature-card:hover,
    .sol-col-left .sol-feature-card.is-active,
    .sol-col-right .sol-feature-card:hover,
    .sol-col-right .sol-feature-card.is-active {
      transform: perspective(700px) rotateY(0deg) translateY(-4px) translateZ(16px) scale(1.02);
      border-color: var(--card-accent);
      box-shadow: 0 16px 36px -8px var(--card-glow), 0 0 0 1.5px var(--card-accent);
    }
    .card-icon-squircle {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.04);
      transform: translateZ(14px);
      transition: transform 0.25s ease;
    }
    .sol-feature-card:hover .card-icon-squircle {
      transform: translateZ(24px) scale(1.1);
    }
    .card-svg {
      width: 20px;
      height: 20px;
      display: block;
    }
    .card-copy-wrap {
      flex: 1;
      min-width: 0;
      transform: translateZ(10px);
    }
    .card-heading {
      font: 700 12.5px/1.25 'Plus Jakarta Sans', 'Manrope', sans-serif;
      color: #0f172a;
      margin: 0 0 2px 0;
    }
    .card-desc {
      font: 400 10.5px/1.35 'Inter', sans-serif;
      color: #64748b;
      margin: 0;
      white-space: normal;
    }
    .card-chevron-btn {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      display: grid;
      place-items: center;
      text-decoration: none;
      flex-shrink: 0;
      transform: translateZ(12px);
      transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    }
    .chevron-glyph {
      font: 700 13px/1 'Manrope', sans-serif;
      color: #94a3b8;
      margin-top: -2px;
      transition: transform 0.2s ease, color 0.2s ease;
    }
    .sol-feature-card:hover .card-chevron-btn {
      background: #ffffff;
      border-color: var(--card-accent);
    }
    .sol-feature-card:hover .chevron-glyph {
      color: var(--card-accent);
      transform: translateX(2px);
    }

    /* CENTER: Orbital Stage (compact to fit viewport) */
    .sol-orbital-col {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .orbital-stage {
      position: relative;
      width: 370px;
      height: 370px;
      display: flex;
      justify-content: center;
      align-items: center;
      user-select: none;
      perspective: 1000px;
      transform-style: preserve-3d;
    }

    .stage-aura-blur {
      position: absolute;
      width: 350px;
      height: 350px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(14, 165, 233, 0.12) 0%, rgba(168, 85, 247, 0.1) 50%, transparent 70%);
      filter: blur(30px);
      pointer-events: none;
      z-index: 0;
      animation: auraPulse 6s ease-in-out infinite;
    }
    @keyframes auraPulse {
      0%, 100% { transform: scale(0.95); opacity: 0.6; }
      50% { transform: scale(1.05); opacity: 0.95; }
    }

    /* Central Fixed AI Core in 3D Space */
    .center-ai-core {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%) translateZ(28px);
      transform-style: preserve-3d;
      width: 112px;
      height: 112px;
      z-index: 15;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .center-core-body {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: radial-gradient(circle at 50% 32%, #0e2a6d 0%, #06194b 55%, #020b22 100%);
      border: 2px solid #00d2ff;
      box-shadow: 0 0 30px rgba(0, 195, 255, 0.6),
                  inset 0 0 20px rgba(0, 225, 255, 0.35),
                  0 18px 40px rgba(2, 9, 30, 0.75);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 6px;
      box-sizing: border-box;
      z-index: 2;
      animation: coreBob3D 4s ease-in-out infinite alternate;
    }
    @keyframes coreBob3D {
      from { transform: translateY(0) scale(1); }
      to { transform: translateY(-5px) scale(1.03); }
    }
    .center-pulse-ring {
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 1.5px solid rgba(0, 210, 255, 0.45);
      animation: hubWavePulse 3.5s ease-out infinite;
      pointer-events: none;
    }
    .center-pulse-ring.ring-2 {
      animation-delay: 1.75s;
      border-color: rgba(168, 85, 247, 0.4);
    }
    @keyframes hubWavePulse {
      0% { transform: scale(0.92); opacity: 0.85; }
      100% { transform: scale(1.4); opacity: 0; }
    }

    .robot-avatar-wrap {
      width: 30px;
      height: 24px;
      margin-bottom: 2px;
      filter: drop-shadow(0 2px 6px rgba(0, 210, 255, 0.5));
    }
    .robot-svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .antenna-glow {
      animation: antennaPulse 2s ease-in-out infinite;
    }
    @keyframes antennaPulse {
      0%, 100% { fill: #00e5ff; filter: drop-shadow(0 0 3px #00e5ff); }
      50% { fill: #7dd3fc; filter: drop-shadow(0 0 8px #38bdf8); }
    }
    .robot-eye {
      animation: blinkEye 4.5s infinite;
      transform-origin: center;
    }
    @keyframes blinkEye {
      0%, 96%, 100% { transform: scaleY(1); }
      98% { transform: scaleY(0.1); }
    }

    .core-text-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1.1;
    }
    .core-ai-text {
      font: 900 14px/1 'Plus Jakarta Sans', sans-serif;
      background: linear-gradient(180deg, #ffffff 0%, #7dd3fc 60%, #00e5ff 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: 0.05em;
    }
    .core-auto-text {
      font: 700 8.5px 'Manrope', sans-serif;
      color: #ffffff;
      letter-spacing: 0.04em;
      margin-top: 1px;
      text-shadow: 0 0 6px rgba(0, 195, 255, 0.6);
    }
    .core-infinity-glyph {
      font: 700 12px/1 'Inter', sans-serif;
      color: #00e5ff;
      margin-top: 1px;
      text-shadow: 0 0 6px #00e5ff;
      animation: infinityPulse 2.4s ease-in-out infinite;
    }
    @keyframes infinityPulse {
      0%, 100% { opacity: 0.7; transform: scale(0.95); }
      50% { opacity: 1; transform: scale(1.15); filter: drop-shadow(0 0 8px #00e5ff); }
    }

    /* CONTINUOUS ORBITAL TRACK ROTATION (22s linear infinite) */
    .orbit-rotator {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      animation: spinOrbit 22s linear infinite;
      transform-origin: center center;
    }
    .orbit-rotator.is-paused {
      animation-play-state: paused;
    }
    @keyframes spinOrbit {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* SVG Canvas with Concentric dashed tracks & connecting rays */
    .orbit-rays-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 2;
    }
    .orbit-dashed-track {
      fill: none;
      stroke: rgba(148, 163, 184, 0.32);
      stroke-width: 1.5;
      stroke-dasharray: 5 6;
    }
    .orbit-sub-track {
      fill: none;
      stroke: rgba(56, 189, 248, 0.28);
      stroke-width: 1.2;
      stroke-dasharray: 4 6;
    }
    .ray-line {
      opacity: 0.75;
    }
    .ray-dot {
      filter: drop-shadow(0 0 4px currentColor);
    }

    /* Orbiting Node Slots: radius is 195 * (370 / 520) = 138.75px */
    .orbit-node-slot {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      transform: rotate(var(--node-angle)) translateY(-139px);
      z-index: 5;
    }

    /* Counter-spin container keeps cards upright at all times */
    .counter-rotate-wrap {
      width: 76px;
      height: 76px;
      margin-left: -38px;
      margin-top: -38px;
      animation: counterSpin 22s linear infinite;
      transform-origin: center center;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .counter-rotate-wrap.is-paused {
      animation-play-state: paused;
    }
    @keyframes counterSpin {
      from { transform: rotate(calc(-1 * var(--node-angle))); }
      to { transform: rotate(calc(-1 * var(--node-angle) - 360deg)); }
    }

    /* Circular Node Bubble matching image */
    .orbit-pod-bubble {
      width: 74px;
      height: 74px;
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid var(--node-color);
      box-shadow: 0 0 16px var(--node-glow), 0 6px 14px rgba(15, 23, 42, 0.08);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4px 2px;
      box-sizing: border-box;
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
      user-select: none;
    }
    .orbit-pod-bubble:hover,
    .orbit-pod-bubble.is-hovered {
      transform: scale(1.06);
      box-shadow: 0 0 24px var(--node-color), 0 8px 18px rgba(15, 23, 42, 0.14);
    }
    .pod-icon-wrap {
      width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .pod-svg {
      width: 20px;
      height: 20px;
      display: block;
    }
    .pod-label {
      font: 700 8px/1.15 'Manrope', sans-serif;
      text-align: center;
      color: #0f172a;
      max-width: 60px;
      margin-top: 2px;
      display: block;
    }

    .mobile-break {
      display: none;
    }

    /* RESPONSIVE LAYOUT */
    @media (min-width: 1440px) {
      .sol-main-container { max-width: 1400px; padding: 0 32px; }
      .sol-ecosystem-row { grid-template-columns: 290px 420px 290px; gap: 24px; }
    }
    @media (min-width: 1680px) {
      .sol-main-container { max-width: 1620px; padding: 0 40px; }
      .sol-ecosystem-row { grid-template-columns: 310px 450px 310px; gap: 28px; }
    }
    @media (min-width: 1920px) {
      .sol-main-container { max-width: 1840px; padding: 0 48px; }
      .sol-showcase-title { font-size: 38px; }
      .sol-showcase-sub { font-size: 14.5px; max-width: 660px; }
      .sol-ecosystem-row { grid-template-columns: 340px 480px 340px; gap: 36px; }
      .sol-feature-card { padding: 14px 16px; border-radius: 16px; }
      .card-heading { font-size: 14.5px; }
      .card-desc { font-size: 12px; }
      .orbital-stage { width: 440px; height: 440px; }
      .orbit-node-slot { transform: rotate(var(--node-angle)) translateY(-165px); }
      .counter-rotate-wrap { width: 88px; height: 88px; margin-left: -44px; margin-top: -44px; }
      .orbit-pod-bubble { width: 84px; height: 84px; }
      .pod-svg { width: 24px; height: 24px; }
      .pod-label { font-size: 9.5px; max-width: 72px; }
      .center-ai-core { width: 130px; height: 130px; }
      .core-ai-text { font-size: 16px; }
      .core-auto-text { font-size: 10px; }
    }
    @media (min-width: 2400px) {
      .sol-main-container { width: 92%; max-width: 2360px; padding: 0 60px; }
      .sol-showcase-title { font-size: 46px; }
      .sol-showcase-sub { font-size: 16.5px; max-width: 780px; }
      .sol-ecosystem-row { grid-template-columns: 400px 560px 400px; gap: 48px; }
      .sol-feature-card { padding: 18px 20px; border-radius: 20px; }
      .card-heading { font-size: 16px; }
      .card-desc { font-size: 13.5px; }
      .orbital-stage { width: 520px; height: 520px; }
      .orbit-node-slot { transform: rotate(var(--node-angle)) translateY(-195px); }
      .counter-rotate-wrap { width: 100px; height: 100px; margin-left: -50px; margin-top: -50px; }
      .orbit-pod-bubble { width: 96px; height: 96px; }
      .pod-svg { width: 28px; height: 28px; }
      .pod-label { font-size: 11px; max-width: 84px; }
      .center-ai-core { width: 154px; height: 154px; }
      .core-ai-text { font-size: 19px; }
      .core-auto-text { font-size: 12px; }
    }
    @media (min-width: 2800px) {
      .sol-main-container { width: 90%; max-width: 2640px; padding: 0 72px; }
      .sol-showcase-title { font-size: 52px; }
      .sol-showcase-sub { font-size: 18.5px; max-width: 880px; }
      .sol-ecosystem-row { grid-template-columns: 460px 640px 460px; gap: 56px; }
      .sol-feature-card { padding: 22px 24px; border-radius: 24px; }
      .card-heading { font-size: 18px; }
      .card-desc { font-size: 15px; }
      .orbital-stage { width: 600px; height: 600px; }
      .orbit-node-slot { transform: rotate(var(--node-angle)) translateY(-225px); }
      .counter-rotate-wrap { width: 114px; height: 114px; margin-left: -57px; margin-top: -57px; }
      .orbit-pod-bubble { width: 110px; height: 110px; }
      .pod-svg { width: 32px; height: 32px; }
      .pod-label { font-size: 12.5px; max-width: 96px; }
      .center-ai-core { width: 176px; height: 176px; }
      .core-ai-text { font-size: 22px; }
      .core-auto-text { font-size: 13.5px; }
    }
    @media (max-width: 1180px) {
      .sol-ecosystem-row {
        grid-template-columns: 240px 350px 240px;
        gap: 16px;
      }
      .orbital-stage {
        width: 350px;
        height: 350px;
      }
      .orbit-node-slot {
        transform: rotate(var(--node-angle)) translateY(-131px);
      }
      .counter-rotate-wrap {
        width: 72px;
        height: 72px;
        margin-left: -36px;
        margin-top: -36px;
      }
      .orbit-pod-bubble {
        width: 70px;
        height: 70px;
      }
      .pod-label {
        font-size: 7.5px;
      }
    }

    @media (max-width: 1024px) {
      .solutions-showcase-section {
        min-height: auto;
        justify-content: flex-start;
        padding: 28px 16px 36px;
      }
      .sol-ecosystem-row {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 24px;
      }
      .sol-cards-col {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 14px;
        width: 100%;
        max-width: 620px;
      }
      .sol-left-col {
        order: 2;
      }
      .sol-right-col {
        order: 3;
      }
      .sol-orbital-col {
        order: 1;
      }
      .orbital-stage {
        width: 340px;
        height: 340px;
      }
      .orbit-node-slot {
        transform: rotate(var(--node-angle)) translateY(-128px);
      }
      .counter-rotate-wrap {
        width: 70px;
        height: 70px;
        margin-left: -35px;
        margin-top: -35px;
      }
      .orbit-pod-bubble {
        width: 68px;
        height: 68px;
      }
    }

    @media (max-width: 768px) {
      .solutions-showcase-section {
        padding: 24px 16px 32px;
      }
      .sol-showcase-head {
        margin-bottom: 14px;
      }
      .sol-showcase-title {
        font-size: 24px;
      }
      .sol-showcase-sub {
        font-size: 12px;
        padding: 0 10px;
      }
      .sol-cards-col {
        grid-template-columns: 1fr;
        width: 100%;
        max-width: 100%;
      }
      .sol-col-left .sol-feature-card,
      .sol-col-right .sol-feature-card {
        transform: none !important;
      }
      .orbital-stage {
        width: 300px;
        height: 300px;
      }
      .orbit-node-slot {
        transform: rotate(var(--node-angle)) translateY(-112px);
      }
      .counter-rotate-wrap {
        width: 66px;
        height: 66px;
        margin-left: -33px;
        margin-top: -33px;
      }
      .orbit-pod-bubble {
        width: 64px;
        height: 64px;
        padding: 3px;
      }
      .pod-svg {
        width: 18px;
        height: 18px;
      }
      .pod-label {
        font-size: 7.2px;
        max-width: 54px;
      }
      .center-ai-core {
        width: 96px;
        height: 96px;
      }
      .core-ai-text {
        font-size: 13px;
      }
      .core-auto-text {
        font-size: 8px;
      }
      .robot-avatar-wrap {
        width: 26px;
      }
    }
    @media (max-width: 360px) {
      .orbital-stage {
        width: 270px;
        height: 270px;
      }
      .orbit-node-slot {
        transform: rotate(var(--node-angle)) translateY(-100px);
      }
      .counter-rotate-wrap {
        width: 58px;
        height: 58px;
        margin-left: -29px;
        margin-top: -29px;
      }
      .orbit-pod-bubble {
        width: 56px;
        height: 56px;
      }
      .pod-svg {
        width: 16px;
        height: 16px;
      }
      .center-ai-core {
        width: 84px;
        height: 84px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .orbit-rotator,
      .counter-rotate-wrap,
      .center-pulse-ring,
      .stage-aura-blur {
        animation: none !important;
      }
    }
  `,
})
export class SolutionsShowcaseComponent {
  nodes = AUTOMATION_NODES;
  isPaused = signal<boolean>(false);
  hoveredId = signal<string | null>(null);

  // Left 3 Cards matching image: Cloud, E-commerce, Business Process
  leftCards = [
    this.nodes.find((n) => n.id === 'cloud')!,
    this.nodes.find((n) => n.id === 'ecommerce')!,
    this.nodes.find((n) => n.id === 'business')!,
  ];

  // Right 3 Cards matching image: Social Media, AI Chatbot, Document
  rightCards = [
    this.nodes.find((n) => n.id === 'social')!,
    this.nodes.find((n) => n.id === 'chatbot')!,
    this.nodes.find((n) => n.id === 'document')!,
  ];

  onNodeHover(id: string): void {
    this.isPaused.set(true);
    this.hoveredId.set(id);
  }

  onNodeLeave(): void {
    this.isPaused.set(false);
    this.hoveredId.set(null);
  }

  onCardHover(id: string): void {
    this.hoveredId.set(id);
  }

  onCardLeave(): void {
    this.hoveredId.set(null);
  }

  selectNode(id: string): void {
    this.hoveredId.set(id);
  }

  // Trigonometry helper for SVG rays from center (260, 260)
  getRayX(angleDegrees: number, radius: number): number {
    const rad = (angleDegrees * Math.PI) / 180;
    return Math.round(260 + radius * Math.sin(rad));
  }

  getRayY(angleDegrees: number, radius: number): number {
    const rad = (angleDegrees * Math.PI) / 180;
    return Math.round(260 - radius * Math.cos(rad));
  }
}



const aboutCards = [
  { title: 'Ideas', description: 'Every great product starts with a meaningful idea.', icon: '💡' },
  { title: 'Design', description: 'We turn ideas into clean and engaging experiences.', icon: '🎨' },
  { title: 'Code', description: 'We build reliable and scalable software with modern technology.', icon: '</>' },
  { title: 'Create', description: 'We transform concepts into working digital products.', icon: '▱' },
  { title: 'Innovate', description: 'We explore better ways to solve real-world problems.', icon: '✦' },
  { title: 'Grow', description: 'We continuously improve products and create new possibilities.', icon: '↗' },
  { title: 'Build', description: 'We build technology with purpose, quality and long-term vision.', icon: '🚀' },
];

const heroFeatures = [
  { title: 'Scale', description: 'Ready for future growth', icon: '↗' },
  { title: 'Technology', description: 'Modern tools and platforms', icon: '◈' },
  { title: 'Digital Experiences', description: 'Simple, useful and engaging', icon: '◎' },
  { title: 'Innovate', description: 'Turning ideas into possibilities', icon: '💡' },
  { title: 'Develop', description: 'Building modern software', icon: '</>' },
  { title: 'Transform', description: 'Improving digital experiences', icon: '☁' },
  { title: 'Automate', description: 'Making work smarter', icon: '⚙' },
  { title: 'Grow', description: 'Creating scalable solutions', icon: '↗' },
  { title: 'Build', description: 'Technology with purpose', icon: '🚀' },
  { title: 'Create', description: 'From concept to product', icon: '✦' },
];
const aboutFeatures = heroFeatures;

@Component({
  selector: 'app-home-about-preview',
  imports: [CommonModule],
  template: `
    <section #section id="about" class="about-page" [class.is-visible]="isVisible()">
      <div class="about-wrapper container">
        <!-- Centered Header matching screenshot -->
        <div class="about-head reveal-top">
          <div class="about-pill-badge">ABOUT BUILD4BIG</div>
          <h2 class="about-head-title">Building <span class="about-gradient-text">Digital Solutions</span> That Matter</h2>
          <p class="about-head-sub">We help businesses, startups and entrepreneurs turn ideas into reliable, scalable digital products.</p>
        </div>

        <section class="about-hero">
          <div class="story-copy reveal-left">
            <span class="story-badge">Our Mission</span>
            <h3>Driven by Innovation &amp; Purpose</h3>
            <p>Build4Big is our technology venture, created with a passion for software, design and modern engineering. We partner with ambitious brands to build scalable, secure and meaningful digital experiences.</p>
            <p>Our commitment is simple — deeply understand real business challenges, engineer smart solutions and continuously optimize how technology drives your growth.</p>
          </div>
          <div class="card-marquee reveal-right" aria-label="Build4Big values">
            <div class="edge edge-left"></div><div class="edge edge-right"></div>
            <div class="card-track">
              <div class="card-set" *ngFor="let _ of [0, 1]">
                <article class="story-card" *ngFor="let card of aboutCards; let i = index">
                  <span class="card-count">0{{ i + 1 }}</span><span class="card-icon">{{ card.icon }}</span>
                  <h3>{{ card.title }}</h3><p>{{ card.description }}</p><span class="card-arrow">→</span>
                </article>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  `,
  styles: `
    :host{display:block}
    .about-page{overflow:hidden;background:radial-gradient(circle at 18% 20%,#eef5ff 0,transparent 42%),radial-gradient(circle at 82% 80%,#f5edff 0,transparent 45%),radial-gradient(circle at 78% 10%,#edf4ff 0,transparent 30%),#f8faff;color:#07133d;min-height:calc(100vh - 64px);box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;padding:24px 0}
    .about-wrapper{width:100%;max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:18px}
    .about-head{text-align:center;max-width:820px;margin:0 auto;position:relative;z-index:3}
    .about-pill-badge{display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#2563eb;background:#eef4ff;border:1.5px solid #c7d8fe;border-radius:9999px;padding:3.5px 16px;box-shadow:0 4px 12px rgba(37,99,235,.08);margin-bottom:8px}
    .about-head-title{font:800 clamp(26px,3.2vw,44px)/1.15 'Manrope',sans-serif;letter-spacing:-.04em;margin:0 0 8px;color:#080f2b}
    .about-gradient-text{background:linear-gradient(135deg,#2563eb 0%,#6366f1 50%,#8b5cf6 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;display:inline-block}
    .about-head-sub{font-size:clamp(13px,1.25vw,15px);color:#55617d;line-height:1.55;max-width:620px;margin:0 auto}
    .about-hero{min-height:auto;display:grid;grid-template-columns:minmax(320px,.92fr) minmax(0,1.08fr);gap:32px;align-items:center;padding:0}
    .story-copy{background:#fff;border:1px solid #e8edff;border-radius:20px;padding:24px 26px;box-shadow:0 10px 30px rgba(37,99,235,.06)}
    .story-badge{display:inline-block;padding:4px 12px;border-radius:20px;background:linear-gradient(100deg,#eff3ff,#fff);color:#265df6;text-transform:uppercase;letter-spacing:.12em;font-size:10px;font-weight:800;box-shadow:0 4px 12px #2457b218;margin-bottom:6px}
    .story-copy h3{font:800 clamp(18px,1.8vw,22px)/1.25 Manrope;letter-spacing:-.03em;color:#080f2b;margin:6px 0 8px}
    .story-copy p{color:#63708d;font-size:13px;line-height:1.55;margin:6px 0}
    .card-marquee{position:relative;overflow:hidden;padding:20px 0;width:100%;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);perspective:1100px}
    .card-track,.card-set{display:flex;gap:16px;width:max-content;transform-style:preserve-3d}
    .card-track{animation:about-cards 30s linear infinite}
    .card-marquee:hover .card-track{animation-play-state:paused}
    .story-card{position:relative;flex:0 0 240px;min-height:230px;padding:22px 20px;border:1px solid #ffffffc9;border-radius:20px;background:linear-gradient(145deg,#f8fbffcf,#dbe7ffcc);box-shadow:0 14px 34px #1b478c16;backdrop-filter:blur(12px);transform-style:preserve-3d;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s ease,border-color .35s ease}
    .story-card:hover{transform:perspective(700px) rotateY(-5deg) rotateX(4deg) translateY(-8px) translateZ(22px) !important;box-shadow:0 24px 48px #1c4baa32,0 0 26px rgba(38,96,249,0.22);border-color:#2660f980}
    .card-count{color:#6276ae;font-size:12px;transform:translateZ(12px)}
    .card-icon{float:right;display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:linear-gradient(145deg,#725aff,#06c8e9);color:#fff;font-size:20px;box-shadow:0 8px 18px #3b66e555;transform:translateZ(26px);transition:transform 0.3s ease;animation:cardIconBob 3.6s ease-in-out infinite}
    .story-card:hover .card-icon{transform:translateZ(38px) scale(1.12);box-shadow:0 12px 26px #3b66e577}
    @keyframes cardIconBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) scale(1.06)}}
    .story-card h3{font:800 24px Manrope;letter-spacing:-.05em;margin:44px 0 6px;transform:translateZ(18px)}
    .story-card p{color:#58698f;font-size:12.5px;line-height:1.5;margin:0;max-width:195px;transform:translateZ(14px)}
    .card-arrow{position:absolute;bottom:20px;left:20px;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#2660f9;background:#fff;box-shadow:0 4px 10px #27428624;font-size:18px;transform:translateZ(20px);transition:all .25s ease}
    .story-card:hover .card-arrow{transform:translateZ(28px) translateX(4px);background:#2660f9;color:#fff;box-shadow:0 6px 14px #2660f944}
    .edge{position:absolute;top:0;bottom:0;width:65px;z-index:2;pointer-events:none}
    .edge-left{left:0;background:linear-gradient(90deg,#f8faff,transparent)}
    .edge-right{right:0;background:linear-gradient(270deg,#f8faff,transparent)}
    .reveal-top,.reveal-left,.reveal-right,.reveal-bottom{opacity:0;will-change:transform,opacity}
    .is-visible .reveal-top{animation:reveal-top .7s cubic-bezier(.22,1,.36,1) both}
    .is-visible .reveal-left{animation:reveal-left .7s .1s cubic-bezier(.22,1,.36,1) both}
    .is-visible .reveal-right{animation:reveal-right .7s .18s cubic-bezier(.22,1,.36,1) both}
    .is-visible .reveal-bottom{animation:reveal-bottom .7s .24s cubic-bezier(.22,1,.36,1) both}
    @keyframes reveal-top{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}
    @keyframes about-cards{to{transform:translateX(-50%)}}
    @keyframes reveal-left{from{opacity:0;transform:translateX(-26px)}to{opacity:1;transform:none}}
    @keyframes reveal-right{from{opacity:0;transform:translateX(26px)}to{opacity:1;transform:none}}
    @keyframes reveal-bottom{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
    @media (min-width: 1440px) {
      .about-wrapper { max-width: 1400px; }
    }
    @media (min-width: 1680px) {
      .about-wrapper { max-width: 1620px; }
    }
    @media (min-width: 1920px) {
      .about-wrapper { max-width: 1840px; gap: 32px; }
      .about-head-title { font-size: clamp(34px, 2.5vw, 48px); }
      .about-head-sub { font-size: 16.5px; max-width: 720px; }
      .about-hero { gap: 40px; }
      .story-copy { padding: 32px 34px; border-radius: 24px; }
      .story-copy h3 { font-size: 25px; }
      .story-copy p { font-size: 15px; }
      .story-card { flex: 0 0 280px; min-height: 260px; padding: 26px 24px; }
      .story-card h3 { font-size: 26px; }
      .story-card p { font-size: 14px; max-width: 230px; }
    }
    @media (min-width: 2400px) {
      .about-wrapper { width: 92%; max-width: 2360px; gap: 40px; }
      .about-head-title { font-size: clamp(42px, 2.6vw, 56px); }
      .about-head-sub { font-size: 18.5px; max-width: 840px; }
      .about-hero { gap: 52px; }
      .story-copy { padding: 40px 44px; border-radius: 28px; }
      .story-copy h3 { font-size: 29px; }
      .story-copy p { font-size: 17px; }
      .story-card { flex: 0 0 320px; min-height: 290px; padding: 30px 28px; }
      .story-card h3 { font-size: 29px; }
      .story-card p { font-size: 15.5px; max-width: 260px; }
    }
    @media (min-width: 2800px) {
      .about-wrapper { width: 90%; max-width: 2640px; gap: 48px; }
      .about-head-title { font-size: clamp(48px, 2.7vw, 64px); }
      .about-head-sub { font-size: 20px; max-width: 920px; }
      .about-hero { gap: 64px; }
      .story-copy { padding: 48px 52px; border-radius: 32px; }
      .story-copy h3 { font-size: 32px; }
      .story-copy p { font-size: 18.5px; }
      .story-card { flex: 0 0 360px; min-height: 320px; padding: 34px 32px; }
      .story-card h3 { font-size: 32px; }
      .story-card p { font-size: 17px; max-width: 290px; }
    }
    @media(max-width:960px){.about-page{min-height:auto;padding:32px 0;overflow-x:hidden}.about-hero{grid-template-columns:1fr;gap:20px;padding-top:10px}.card-marquee{width:100%;margin:0}.story-copy p{font-size:14px}}
    @media(max-width:768px){.story-card{transform:none!important}}
    @media(max-width:560px){.about-page{padding:24px 0}.about-head-title{font-size:clamp(22px,6.5vw,28px)}.about-head-sub{font-size:12.5px;padding:0 8px}.story-copy{padding:18px 16px}.story-card{flex-basis:220px;min-height:210px;padding:16px}.card-marquee{width:100%;margin:0;mask-image:none}.edge{display:none}}
    @media(prefers-reduced-motion:reduce){.reveal-top,.reveal-left,.reveal-right,.reveal-bottom{opacity:1!important;transform:none!important;animation:none!important}.card-track{animation:none}.story-card{transition:none}}
  `,
})
export class HomeAboutPreviewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('section') section?: ElementRef<HTMLElement>;
  isVisible = signal(false);
  private observer?: IntersectionObserver;
  aboutCards = aboutCards;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          this.isVisible.set(true);
          this.observer?.disconnect();
        }
      }, { threshold: 0.1 });
      if (this.section) this.observer.observe(this.section.nativeElement);
    } else {
      this.isVisible.set(true);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, HomeAboutPreviewComponent],
  template: `<main><app-home-about-preview></app-home-about-preview></main>`,
  styles: `:host { display:block; animation: pageEnter 0.42s cubic-bezier(0.22,1,0.36,1) both; }
           @keyframes pageEnter { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
           @media(prefers-reduced-motion:reduce){:host{animation:none}}`,
})
export class AboutComponent {}
@Component({
  selector: 'app-ai',
  imports: [CommonModule, RouterLink, HeaderComponent, FooterComponent],
  template: `<app-header></app-header>
    <main class="page container">
      <div class="ai-head">
        <div>
          <div class="eyebrow">Powered by AI</div>
          <h1>Smarter Solutions<br />with Artificial Intelligence</h1>
          <p>
            We build AI-powered tools to help businesses automate processes,
            improve customer experience and make data-driven decisions.
          </p>
          <div class="ai-list">
            <div *ngFor="let x of items">
              <i>{{ x[0] }}</i
              ><span
                ><b>{{ x[1] }}</b
                ><small>{{ x[2] }}</small></span
              >
            </div>
          </div>
        </div>
        <div class="robot">
          <div class="antenna">⌁</div>
          <div class="face">●　●</div>
          <div class="body">◉</div>
        </div>
      </div>
      <section class="dark-cta">
        <div>
          <b>Let's bring AI to your business</b
          ><span>Transform your ideas with the power of AI.</span>
        </div>
        <a routerLink="/contact" class="btn">Get in Touch　→</a>
      </section>
    </main>
    <app-footer></app-footer>`,
  styles: `
    .ai-head {
      max-width: 900px;
      margin: auto;
      display: grid;
      grid-template-columns: 1.25fr 0.75fr;
      align-items: center;
      gap: 25px;
    }
    .ai-head h1 {
      font-size: 37px;
      margin: 12px 0;
    }
    .ai-head p {
      font-size: 13px;
      color: #69708a;
      line-height: 1.7;
    }
    .ai-list {
      margin-top: 25px;
    }
    .ai-list > div {
      display: flex;
      gap: 14px;
      align-items: center;
      margin: 17px 0;
    }
    .ai-list i {
      font-style: normal;
      color: #3159f5;
      border: 1px solid #e3e8fc;
      border-radius: 50%;
      width: 39px;
      height: 39px;
      display: grid;
      place-items: center;
    }
    .ai-list b,
    .ai-list small {
      display: block;
    }
    .ai-list b {
      font-size: 13px;
    }
    .ai-list small {
      font-size: 11px;
      color: #69708a;
      margin-top: 3px;
    }
    .robot {
      height: 370px;
      position: relative;
      display: grid;
      place-content: center;
      filter: drop-shadow(0 20px 25px #6380ff55);
    }
    .face {
      width: 170px;
      height: 135px;
      border-radius: 48%;
      background: radial-gradient(
        circle at 30% 35%,
        #1d50e8 0 10%,
        #071337 12% 34%,
        #dce5ff 36%
      );
      color: #7c9cff;
      padding: 54px 33px;
      font-size: 20px;
      letter-spacing: 15px;
      white-space: nowrap;
    }
    .body {
      width: 115px;
      height: 150px;
      border-radius: 45px;
      background: linear-gradient(120deg, #f3f6ff, #8da3e9);
      margin: -12px auto 0;
      text-align: center;
      padding-top: 60px;
      color: #071337;
    }
    .antenna {
      text-align: center;
      color: #3159f5;
      font-size: 42px;
    }
    .dark-cta {
      max-width: 900px;
      margin: 25px auto;
      background: linear-gradient(100deg, #080f2b, #173b92);
      color: #fff;
      padding: 25px 30px;
      border-radius: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .dark-cta b,
    .dark-cta span {
      display: block;
    }
    .dark-cta span {
      font-size: 12px;
      color: #c9d2f5;
      margin-top: 5px;
    }
    .dark-cta .btn {
      font-size: 12px;
      background: #3159f5;
    }
    @media (max-width: 650px) {
      .ai-head {
        grid-template-columns: 1fr;
      }
      .robot {
        height: 240px;
        transform: scale(0.7);
      }
      .dark-cta {
        align-items: flex-start;
        flex-direction: column;
        gap: 16px;
      }
    }
  `,
})
export class AiComponent {
  items = [
    ['◌', 'AI Chatbots', 'Automate customer support and engagement.'],
    ['◈', 'AI for Business', 'Intelligent solutions for smarter decisions.'],
    ['⌁', 'Data Analysis', 'Turn your data into valuable insights.'],
    ['✦', 'Custom AI Solutions', 'Tailored AI tools for your unique needs.'],
  ];
}
@Component({
  selector: 'app-simple',
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    HeaderComponent,
    FooterComponent,
  ],
  template: `<app-header></app-header>
    <main class="page container">
      <div class="page-head">
        <div class="eyebrow">{{ label }}</div>
        <h1>{{ title }}</h1>
        <p>{{ intro }}</p>
      </div>
      <ng-container [ngSwitch]="kind"
        ><section *ngSwitchCase="'contact'" class="two">
          <div>
            <h3>Contact Information</h3>
            <p class="copytext">
              ⌖ Theni Rd, Kalavasal,<br />Madurai, Tamil Nadu - 625010
            </p>
            <p class="copytext">
              <a href="tel:+919342597035" style="color:inherit;text-decoration:none;">☎ +91 93425 97035</a><br /><a href="https://wa.me/919360004214" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;">◉ +91 93600 04214</a><br /><a href="mailto:info@build4big.com" style="color:inherit;text-decoration:none;">✉ info@build4big.com</a><br />◷ Mon – Sun: 9:00 AM – 5:00 PM
            </p>
          </div>
          <form class="card form">
            <h3>Send us a message</h3>
            <input placeholder="Your Name" /><input
              placeholder="Your Email"
            /><textarea placeholder="Your Message"></textarea
            ><button class="btn">Send Message　→</button>
          </form>
        </section>
        <section *ngSwitchCase="'careers'" class="two">
          <div>
            <h2>Great People Build Great Things</h2>
            <div class="pill">⌂ Flexible Work　　▰ Learning & Growth</div>
            <div class="pill">✦ Innovative Projects　　☻ Supportive Team</div>
          </div>
          <div class="illustration">👨🏽‍💻</div>
        </section>
        <section *ngSwitchCase="'careers'" class="jobs">
          <h2>Open Positions</h2>
          <article *ngFor="let j of jobs">
            <span
              ><b>{{ j }}</b
              ><small>Madurai | Full-time</small></span
            ><button>Apply Now</button>
          </article>
        </section>
        <section *ngSwitchCase="'blog'" class="blog-grid">
          <article class="blog card" *ngFor="let p of posts">
            <img [src]="p.image" [alt]="p.title" loading="lazy" decoding="async" />
            <div>
              <small>{{ p.date }}</small>
              <h3>{{ p.title }}</h3>
              <p>{{ p.excerpt }}</p>
              <a [routerLink]="['/blog', p.id]">Read More　→</a>
            </div>
          </article>
        </section></ng-container
      >
    </main>
    <app-footer></app-footer>`,
  styles: `
    .two {
      max-width: 860px;
      margin: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }
    .copytext {
      font-size: 14px;
      color: #535d77;
      line-height: 2.1;
    }
    .form {
      padding: 25px;
      display: grid;
      gap: 12px;
    }
    .form input,
    .form textarea {
      padding: 13px;
      border: 0;
      border-radius: 8px;
      background: #f4f6fc;
    }
    .form textarea {
      height: 100px;
    }
    .illustration {
      font-size: 165px;
      text-align: center;
      background: #edf1ff;
      border-radius: 20px;
      padding: 35px;
    }
    .pill {
      padding: 14px;
      background: #f4f6ff;
      margin: 12px 0;
      border-radius: 10px;
      font-size: 13px;
      color: #3159f5;
    }
    .jobs {
      max-width: 860px;
      margin: 42px auto;
    }
    .jobs article {
      display: flex;
      justify-content: space-between;
      padding: 16px;
      border: 1px solid #e5e9f4;
      border-radius: 10px;
      margin: 10px 0;
    }
    .jobs b,
    .jobs small {
      display: block;
    }
    .jobs small {
      font-size: 11px;
      color: #69708a;
      margin-top: 4px;
    }
    .jobs button {
      border: 1px solid #3159f5;
      border-radius: 7px;
      color: #3159f5;
      background: #fff;
    }
    .blog-grid {
      max-width: 860px;
      margin: auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .blog {
      overflow: hidden;
    }
    .blog img {
      width: 100%;
      height: 170px;
      object-fit: cover;
    }
    .blog > div {
      padding: 17px;
    }
    .blog small,
    .blog p {
      color: #69708a;
      font-size: 11px;
    }
    .blog h3 {
      font-size: 16px;
      margin: 8px 0;
    }
    .blog a {
      font-size: 12px;
      color: #3159f5;
      font-weight: bold;
    }
    @media (max-width: 650px) {
      .two,
      .blog-grid {
        grid-template-columns: 1fr;
      }
      .illustration {
        font-size: 110px;
      }
    }
    :host { display: block; animation: pageEnter 0.42s cubic-bezier(0.22,1,0.36,1) both; }
    @keyframes pageEnter { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
    .blog.card { transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease; }
    .blog.card:hover { transform: translateY(-6px); box-shadow: 0 18px 42px rgba(22,32,80,0.12); }
    .jobs article { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .jobs article:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(22,32,80,0.08); }
    @media (prefers-reduced-motion: reduce) { :host{animation:none} .blog.card,.jobs article{transition:none} }
  `,
})
export class SimpleComponent {
  kind = '';
  label = '';
  title = '';
  intro = '';
  jobs = ['Frontend Developer', 'Backend Developer', 'UI/UX Designer'];
  posts = posts;
  constructor(route: ActivatedRoute) {
    const d = route.snapshot.data;
    this.kind = d['kind'] as string;
    this.label = d['label'] as string;
    this.title = d['title'] as string;
    this.intro = d['intro'] as string;
  }
}
@Component({
  selector: 'app-blog-showcase',
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div #blogRoot class="blog-showcase-container" [class.is-visible]="isVisible()">
      <!-- Ambient Glow and Floating Shapes -->
      <div class="glow-orb glow-top-left" aria-hidden="true"></div>
      <div class="glow-orb glow-top-right" aria-hidden="true"></div>
      <div class="glow-orb glow-center" aria-hidden="true"></div>

      <!-- HERO SECTION -->
      <div class="blog-hero container">
        <div class="hero-left">
          <div class="badge-eyebrow">OUR BLOG</div>
          <h1 class="hero-heading">
            Discover Ideas<br />
            for a <span class="gradient-text">Smarter Tomorrow.</span>
          </h1>
          <p class="hero-subtitle">
            Explore expert insights, practical guides, and real stories on
            technology, AI, business and digital transformation.
          </p>

          <!-- Search Bar -->
          <div class="search-bar-wrap">
            <span class="search-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              class="search-input"
              placeholder="Search articles, topics or keywords..."
              [(ngModel)]="searchQuery"
            />
            <button class="search-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        <!-- Hero Right: 3D Illustration Graphic with Book, Bulb, Floating Badges & Scribbles -->
        <div class="hero-right" aria-hidden="true">
          <!-- Handwritten Scribble Top -->
          <div class="handwritten-scribble scribble-top">
            <span>Better<br />Ideas<br />Brighter<br />Tomorrow</span>
            <svg class="scribble-curve" viewBox="0 0 50 40" fill="none">
              <path d="M10 5 C25 25, 30 35, 42 30" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" fill="none"/>
              <polyline points="35 30 43 30 40 22" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <!-- Handwritten Scribble Right -->
          <div class="handwritten-scribble scribble-right">
            <span>Knowledge<br />for a<br />Bigger Impact</span>
            <svg class="scribble-curve-right" viewBox="0 0 60 40" fill="none">
              <path d="M45 5 C30 25, 20 30, 8 32" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" fill="none"/>
              <polyline points="15 26 7 32 14 38" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>

          <!-- Floating Badges -->
          <div class="floating-badge badge-grow">
            <span class="badge-icon">📖</span>
            <span class="badge-txt">Grow</span>
          </div>
          <div class="floating-badge badge-share">
            <span class="badge-icon">🔗</span>
            <span class="badge-txt">Share</span>
          </div>
          <div class="floating-badge badge-innovate">
            <span class="badge-icon">🚀</span>
            <span class="badge-txt">Innovate</span>
          </div>

          <!-- Book & Glowing Idea Bulb Illustration -->
          <div class="illustration-stage">
            <div class="bulb-halo"></div>
            <div class="bulb-graphic">
              <div class="bulb-glow">💡</div>
              <div class="bulb-rays">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            </div>
            <div class="open-book-graphic">
              <div class="book-pages left-page"></div>
              <div class="book-spine"></div>
              <div class="book-pages right-page"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- FILTER PILLS & SORT ROW -->
      <div class="filter-sort-row container">
        <div class="category-pills">
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'All Posts'"
            (click)="setCategory('All Posts')"
          >
            All Posts
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'Technology'"
            (click)="setCategory('Technology')"
          >
            <span class="pill-icon">💻</span> Technology
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'AI & Automation'"
            (click)="setCategory('AI & Automation')"
          >
            <span class="pill-icon">🤖</span> AI & Automation
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'Web Development'"
            (click)="setCategory('Web Development')"
          >
            <span class="pill-icon">&lt;/&gt;</span> Web Development
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'Business'"
            (click)="setCategory('Business')"
          >
            <span class="pill-icon">📊</span> Business
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'Productivity'"
            (click)="setCategory('Productivity')"
          >
            <span class="pill-icon">💡</span> Productivity
          </button>
          <button
            class="pill-btn"
            [class.active]="selectedCategory === 'Tips & Guides'"
            (click)="setCategory('Tips & Guides')"
          >
            <span class="pill-icon">📝</span> Tips & Guides
          </button>
        </div>

        <div class="sort-dropdown">
          <span class="sort-label">Sort by:</span>
          <select [(ngModel)]="sortBy" class="sort-select">
            <option value="latest">Latest</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </div>

      <!-- MAIN CONTENT SPLIT: FEATURED + LATEST (LEFT) & TRENDING + NEWSLETTER (RIGHT) -->
      <div class="main-content-split container">
        <!-- LEFT COLUMN: Latest Articles & Featured Article -->
        <div class="content-left">
          <!-- Latest Articles Section (First) -->
          <div class="latest-section">
            <div class="latest-header">
              <div>
                <h3 class="latest-title">Latest Articles</h3>
                <p class="latest-subtitle">Fresh insights, practical guides and stories to fuel your growth.</p>
              </div>
              <a href="#blog" class="view-all-link">View All Articles <span>→</span></a>
            </div>

            <div class="latest-cards-grid">
              <article class="mini-article-card" *ngFor="let p of filteredPosts">
                <div class="mini-img-wrap">
                  <img [src]="p.image" [alt]="p.title" loading="lazy" />
                  <span class="mini-category-badge">{{ p.category | uppercase }}</span>
                </div>
                <div class="mini-body">
                  <div class="mini-meta-row">
                    <span class="mini-cat-name">{{ p.category | uppercase }}</span>
                    <span class="mini-date">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {{ p.date }}
                    </span>
                  </div>
                  <h4 class="mini-title">{{ p.title }}</h4>
                  <div class="mini-footer">
                    <span class="read-time-pill">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {{ p.readTime || '5 min read' }}
                    </span>
                    <a [routerLink]="['/blog', p.id]" class="mini-arrow-btn" [attr.aria-label]="'Read ' + p.title">
                      <span>→</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <!-- Featured Article Banner (Second) -->
          <article class="featured-card" *ngIf="featuredPost">
            <div class="featured-img-wrap">
              <img [src]="featuredPost.image" [alt]="featuredPost.title" loading="lazy" />
              <div class="featured-chip">
                <span>★ Featured Article</span>
              </div>
              <div class="laptop-overlay">
                <div class="overlay-text">
                  <span>Ideas<br />Build<br />Better<br />Tomorrows</span>
                  <small>Build4Big</small>
                </div>
              </div>
            </div>

            <div class="featured-body">
              <div class="meta-row">
                <span class="category-tag-blue">{{ featuredPost.category | uppercase }}</span>
                <span class="meta-time">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  {{ featuredPost.date }}
                </span>
              </div>

              <h2 class="featured-title">{{ featuredPost.title }}</h2>
              <p class="featured-desc">{{ featuredPost.excerpt }}</p>

              <div class="featured-footer">
                <div class="author-badge">
                  <div class="avatar-stack">
                    <span class="avatar-icon">👨‍💻</span>
                  </div>
                  <span class="author-name">By {{ featuredPost.author || 'Build4Big Team' }}</span>
                </div>
                <a [routerLink]="['/blog', featuredPost.id]" class="btn-read-full">
                  Read Full Article <span>→</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        <!-- RIGHT COLUMN: Trending Posts & Stay Updated Card -->
        <aside class="content-right">
          <!-- Trending Posts Card -->
          <div class="sidebar-card trending-card">
            <div class="sidebar-header">
              <div class="trending-title-wrap">
                <span class="fire-icon">🔥</span>
                <h3 class="sidebar-title">Trending Posts</h3>
              </div>
              <a href="#blog" class="sidebar-link">View All <span>→</span></a>
            </div>

            <div class="trending-list">
              <article class="trending-item" *ngFor="let t of trendingPosts; let i = index">
                <span class="item-rank">0{{ i + 1 }}</span>
                <div class="trending-thumb">
                  <img [src]="t.image" [alt]="t.title" loading="lazy" />
                </div>
                <div class="trending-details">
                  <h4 class="trending-headline">
                    <a [routerLink]="['/blog', t.id]">{{ t.title }}</a>
                  </h4>
                  <div class="trending-meta">
                    <span>{{ t.date }}</span>
                    <span class="dot">•</span>
                    <span>{{ t.readTime || '4 min read' }}</span>
                  </div>
                </div>
                <a [routerLink]="['/blog', t.id]" class="trending-arrow" aria-label="Read article">
                  <span>→</span>
                </a>
              </article>
            </div>
          </div>

          <!-- Stay Updated (Newsletter) Card -->
          <div class="sidebar-card newsletter-card">
            <div class="newsletter-icon-wrap">
              <div class="paper-airplane" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </div>
              <div class="mail-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
            </div>

            <h3 class="newsletter-title">Stay Updated</h3>
            <p class="newsletter-desc">
              Get the latest articles, insights and resources delivered to your inbox.
            </p>

            <form class="newsletter-form" (submit)="subscribe($event)">
              <input
                type="email"
                placeholder="Enter your email address"
                [(ngModel)]="subscriberEmail"
                name="email"
                class="newsletter-input"
                required
              />
              <button type="submit" class="btn-subscribe">
                <span>{{ subscribed ? 'Subscribed! 🎉' : 'Subscribe →' }}</span>
              </button>
            </form>

            <p class="newsletter-footnote">No spam. Just valuable content.</p>
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
    }

    .blog-showcase-container {
      position: relative;
      overflow: hidden;
      padding: 32px 16px 55px;
      background: linear-gradient(180deg, #f8faff 0%, #f1f5fd 50%, #f8faff 100%);
      color: #0f172a;
      min-height: 100vh;
      box-sizing: border-box;
    }

    /* Staggered Scroll Reveal */
    .blog-hero, .filter-sort-row, .featured-card, .latest-section, .trending-card, .newsletter-card {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .is-visible .blog-hero {
      opacity: 1;
      transform: none;
      transition-delay: 0.05s;
    }
    .is-visible .filter-sort-row {
      opacity: 1;
      transform: none;
      transition-delay: 0.15s;
    }
    .is-visible .featured-card {
      opacity: 1;
      transform: none;
      transition-delay: 0.22s;
    }
    .is-visible .latest-section {
      opacity: 1;
      transform: none;
      transition-delay: 0.3s;
    }
    .is-visible .trending-card {
      opacity: 1;
      transform: none;
      transition-delay: 0.24s;
    }
    .is-visible .newsletter-card {
      opacity: 1;
      transform: none;
      transition-delay: 0.34s;
    }

    /* Ambient Glow Circles */
    .glow-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      pointer-events: none;
      z-index: 0;
      opacity: 0.55;
    }
    .glow-top-left {
      width: 380px;
      height: 380px;
      background: radial-gradient(circle, #bfdbfe, #93c5fd);
      top: -120px;
      left: -80px;
      animation: floatGlow 9s ease-in-out infinite alternate;
    }
    .glow-top-right {
      width: 440px;
      height: 440px;
      background: radial-gradient(circle, #ddd6fe, #bfdbfe);
      top: 40px;
      right: -100px;
      animation: floatGlow 11s 1s ease-in-out infinite alternate-reverse;
    }
    .glow-center {
      width: 320px;
      height: 320px;
      background: radial-gradient(circle, #e0e7ff, #ede9fe);
      bottom: 200px;
      left: 30%;
      animation: floatGlow 13s ease-in-out infinite alternate;
    }
    @keyframes floatGlow {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(25px, -20px) scale(1.08); }
    }

    /* HERO SECTION */
    .blog-hero {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 36px;
      align-items: center;
      position: relative;
      z-index: 1;
      padding-top: 0;
      margin-bottom: 30px;
    }

    .badge-eyebrow {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.16em;
      color: #2563eb;
      margin-bottom: 10px;
    }

    .hero-heading {
      font: 800 clamp(38px, 4.4vw, 56px)/1.12 Manrope, sans-serif;
      color: #0a1128;
      margin: 0 0 16px;
      letter-spacing: -0.04em;
    }

    .gradient-text {
      background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-subtitle {
      font-size: 16px;
      line-height: 1.65;
      color: #475569;
      max-width: 520px;
      margin: 0 0 28px;
    }

    /* Search Bar */
    .search-bar-wrap {
      display: flex;
      align-items: center;
      background: #ffffff;
      border: 1.5px solid #e2e8f0;
      border-radius: 9999px;
      padding: 6px 8px 6px 18px;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.08);
      max-width: 480px;
      transition: border-color 0.25s, box-shadow 0.25s;
    }
    .search-bar-wrap:focus-within {
      border-color: #3b82f6;
      box-shadow: 0 10px 28px rgba(37, 99, 235, 0.16);
    }
    .search-icon {
      display: flex;
      align-items: center;
      margin-right: 10px;
    }
    .search-input {
      flex: 1;
      border: none;
      outline: none;
      font-size: 14.5px;
      color: #0f172a;
      background: transparent;
    }
    .search-input::placeholder {
      color: #94a3b8;
    }
    .search-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #2563eb;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s, background 0.2s;
    }
    .search-btn:hover {
      background: #1d4ed8;
      transform: scale(1.05);
    }

    /* HERO RIGHT ILLUSTRATION */
    .hero-right {
      position: relative;
      height: 330px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .handwritten-scribble {
      position: absolute;
      font-family: 'Caveat', cursive;
      font-size: 19px;
      font-weight: 700;
      color: #2563eb;
      line-height: 1.1;
      pointer-events: none;
    }
    .scribble-top {
      top: 15px;
      left: 15px;
      transform: rotate(-10deg);
    }
    .scribble-top .scribble-curve {
      width: 36px;
      height: 30px;
      margin-top: 2px;
      margin-left: 15px;
    }
    .scribble-right {
      top: 45px;
      right: 5px;
      transform: rotate(8deg);
      text-align: right;
    }
    .scribble-right .scribble-curve-right {
      width: 45px;
      height: 28px;
      margin-top: 2px;
      margin-left: auto;
    }

    /* Floating Badges */
    .floating-badge {
      position: absolute;
      background: #ffffff;
      padding: 7px 16px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      box-shadow: 0 8px 22px rgba(37, 99, 235, 0.12);
      border: 1px solid #e2e8f0;
      font-size: 12.5px;
      font-weight: 700;
      color: #0f172a;
      z-index: 4;
      animation: badgeFloat 5s ease-in-out infinite alternate;
    }
    .badge-grow {
      top: 85px;
      left: 55px;
      animation-delay: 0s;
    }
    .badge-share {
      top: 50px;
      right: 90px;
      animation-delay: 1.2s;
    }
    .badge-innovate {
      bottom: 75px;
      right: 35px;
      animation-delay: 2.2s;
    }
    @keyframes badgeFloat {
      0% { transform: translateY(0); }
      100% { transform: translateY(-8px); }
    }

    /* Open Book & Glowing Bulb */
    .illustration-stage {
      position: relative;
      width: 280px;
      height: 220px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
    }
    .bulb-halo {
      position: absolute;
      top: 15px;
      width: 140px;
      height: 140px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.35) 0%, rgba(147, 197, 253, 0) 70%);
      animation: bulbBreathe 3.5s ease-in-out infinite alternate;
    }
    @keyframes bulbBreathe {
      0% { transform: scale(0.9); opacity: 0.6; }
      100% { transform: scale(1.15); opacity: 1; }
    }
    .bulb-graphic {
      position: absolute;
      top: 25px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 56px;
      z-index: 3;
      filter: drop-shadow(0 0 16px rgba(59, 130, 246, 0.7));
      animation: bulbGlowPulse 4s ease-in-out infinite alternate;
    }
    @keyframes bulbGlowPulse {
      0% { transform: translateY(0); filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.5)); }
      100% { transform: translateY(-6px); filter: drop-shadow(0 0 24px rgba(59, 130, 246, 0.95)); }
    }
    .open-book-graphic {
      width: 220px;
      height: 70px;
      position: relative;
      display: flex;
      perspective: 600px;
      filter: drop-shadow(0 14px 22px rgba(37, 99, 235, 0.22));
    }
    .book-pages {
      flex: 1;
      height: 100%;
      background: linear-gradient(135deg, #ffffff 0%, #dbeafe 100%);
      border: 2px solid #2563eb;
    }
    .left-page {
      border-radius: 12px 0 0 12px;
      transform: rotateY(18deg) skewY(-4deg);
      border-right: none;
    }
    .right-page {
      border-radius: 0 12px 12px 0;
      transform: rotateY(-18deg) skewY(4deg);
      border-left: none;
    }
    .book-spine {
      width: 14px;
      background: #1d4ed8;
      border-radius: 4px;
    }

    /* FILTER & SORT ROW */
    .filter-sort-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 36px;
      position: relative;
      z-index: 2;
    }
    .category-pills {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .pill-btn {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 9999px;
      padding: 9px 18px;
      font-size: 13.5px;
      font-weight: 600;
      color: #334155;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: all 0.22s ease;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
    }
    .pill-btn:hover {
      border-color: #93c5fd;
      background: #eff6ff;
      color: #1d4ed8;
      transform: translateY(-2px);
    }
    .pill-btn.active {
      background: #2563eb;
      border-color: #2563eb;
      color: #ffffff;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
    }
    .pill-icon {
      font-size: 13px;
    }

    .sort-dropdown {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13.5px;
      color: #64748b;
    }
    .sort-select {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 9999px;
      padding: 7px 14px;
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      outline: none;
      cursor: pointer;
    }

    /* MAIN CONTENT SPLIT */
    .main-content-split {
      display: grid;
      grid-template-columns: 1.8fr 1fr;
      gap: 32px;
      position: relative;
      z-index: 2;
    }

    /* FEATURED ARTICLE BANNER */
    .featured-card {
      background: #ffffff;
      border-radius: 24px;
      border: 1px solid #e2e8f0;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      box-shadow: 0 10px 32px rgba(37, 99, 235, 0.07);
      margin-top: 36px;
      margin-bottom: 20px;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
    }
    .featured-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 18px 44px rgba(37, 99, 235, 0.13);
    }
    .featured-img-wrap {
      position: relative;
      min-height: 270px;
      overflow: hidden;
    }
    .featured-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    .featured-card:hover .featured-img-wrap img {
      transform: scale(1.04);
    }
    .featured-chip {
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(124, 58, 237, 0.92);
      backdrop-filter: blur(8px);
      color: #ffffff;
      font-size: 11.5px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 9999px;
      box-shadow: 0 4px 12px rgba(124, 58, 237, 0.35);
    }
    .laptop-overlay {
      position: absolute;
      bottom: 20px;
      left: 20px;
      right: 20px;
      background: rgba(15, 23, 42, 0.78);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 12px;
      padding: 14px 16px;
      color: #ffffff;
    }
    .overlay-text span {
      display: block;
      font: 700 13px/1.3 Manrope;
      color: #ffffff;
    }
    .overlay-text small {
      display: block;
      font-size: 10.5px;
      color: #93c5fd;
      margin-top: 4px;
      letter-spacing: 0.05em;
    }

    .featured-body {
      padding: 30px 28px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .meta-row {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 14px;
      font-size: 12px;
    }
    .category-tag-blue {
      color: #2563eb;
      font-weight: 800;
      letter-spacing: 0.08em;
    }
    .meta-time {
      color: #64748b;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .featured-title {
      font: 800 24px/1.25 Manrope, sans-serif;
      color: #0a1128;
      margin: 0 0 12px;
      letter-spacing: -0.03em;
    }
    .featured-desc {
      font-size: 14px;
      line-height: 1.6;
      color: #64748b;
      margin: 0 0 24px;
    }
    .featured-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      margin-top: auto;
    }
    .author-badge {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .avatar-stack {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }
    .author-name {
      font-size: 13px;
      font-weight: 600;
      color: #334155;
    }
    .btn-read-full {
      background: #2563eb;
      color: #ffffff;
      padding: 10px 20px;
      border-radius: 9999px;
      font-size: 13px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.22s ease;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
    }
    .btn-read-full:hover {
      background: #1d4ed8;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.36);
    }

    /* LATEST ARTICLES SECTION */
    .latest-section {
      margin-top: 10px;
    }
    .latest-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 22px;
    }
    .latest-title {
      font: 800 24px Manrope;
      color: #0a1128;
      margin: 0 0 4px;
    }
    .latest-subtitle {
      font-size: 13.5px;
      color: #64748b;
      margin: 0;
    }
    .view-all-link {
      font-size: 13px;
      font-weight: 700;
      color: #2563eb;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: color 0.2s;
    }
    .view-all-link:hover {
      color: #1d4ed8;
    }

    .latest-cards-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
    .mini-article-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 4px 18px rgba(15, 23, 42, 0.05);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    .mini-article-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 14px 30px rgba(37, 99, 235, 0.12);
    }
    .mini-img-wrap {
      position: relative;
      height: 140px;
      overflow: hidden;
    }
    .mini-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }
    .mini-article-card:hover .mini-img-wrap img {
      transform: scale(1.05);
    }
    .mini-category-badge {
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(6px);
      color: #ffffff;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 3px 8px;
      border-radius: 6px;
    }
    .mini-body {
      padding: 16px 14px 14px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .mini-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      font-size: 11px;
    }
    .mini-cat-name {
      color: #2563eb;
      font-weight: 800;
      letter-spacing: 0.05em;
    }
    .mini-date {
      color: #94a3b8;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .mini-title {
      font: 700 15px/1.3 Manrope;
      color: #0f172a;
      margin: 0 0 14px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .mini-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid #f1f5f9;
    }
    .read-time-pill {
      font-size: 11.5px;
      color: #64748b;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .mini-arrow-btn {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #eff6ff;
      color: #2563eb;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 14px;
      transition: all 0.2s;
    }
    .mini-article-card:hover .mini-arrow-btn {
      background: #2563eb;
      color: #ffffff;
      transform: translateX(3px);
    }

    /* RIGHT SIDEBAR COLUMN */
    .sidebar-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 22px;
      padding: 24px;
      box-shadow: 0 6px 24px rgba(15, 23, 42, 0.05);
      margin-bottom: 26px;
      transition: transform 0.25s, box-shadow 0.25s;
    }
    .sidebar-card:hover {
      box-shadow: 0 12px 32px rgba(37, 99, 235, 0.09);
    }
    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
    }
    .trending-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .fire-icon {
      font-size: 18px;
    }
    .sidebar-title {
      font: 800 18px Manrope;
      color: #0a1128;
      margin: 0;
    }
    .sidebar-link {
      font-size: 12.5px;
      font-weight: 700;
      color: #2563eb;
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    /* Trending List Items */
    .trending-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .trending-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-bottom: 14px;
      border-bottom: 1px solid #f1f5f9;
      transition: transform 0.2s ease;
    }
    .trending-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .trending-item:hover {
      transform: translateX(4px);
    }
    .item-rank {
      font: 800 16px Manrope;
      color: #94a3b8;
      width: 24px;
      flex-shrink: 0;
    }
    .trending-thumb {
      width: 54px;
      height: 54px;
      border-radius: 12px;
      overflow: hidden;
      flex-shrink: 0;
    }
    .trending-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .trending-details {
      flex: 1;
      min-width: 0;
    }
    .trending-headline {
      font: 700 13px/1.3 Manrope;
      margin: 0 0 4px;
    }
    .trending-headline a {
      color: #0f172a;
      transition: color 0.2s;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .trending-headline a:hover {
      color: #2563eb;
    }
    .trending-meta {
      font-size: 11px;
      color: #94a3b8;
      display: flex;
      align-items: center;
      gap: 5px;
    }
    .trending-arrow {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #f8fafc;
      color: #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      flex-shrink: 0;
      transition: all 0.2s;
    }
    .trending-item:hover .trending-arrow {
      background: #2563eb;
      color: #ffffff;
    }

    /* NEWSLETTER CARD */
    .newsletter-card {
      background: linear-gradient(145deg, #ffffff 0%, #f0f6ff 100%);
      border: 1.5px solid #dbeafe;
      position: relative;
    }
    .newsletter-icon-wrap {
      position: relative;
      width: 52px;
      height: 52px;
      margin-bottom: 14px;
    }
    .mail-badge {
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .paper-airplane {
      position: absolute;
      top: -10px;
      right: -12px;
      opacity: 0.75;
      animation: planeSway 4s ease-in-out infinite alternate;
    }
    @keyframes planeSway {
      0% { transform: translateY(0) rotate(0deg); }
      100% { transform: translateY(-6px) rotate(4deg); }
    }
    .newsletter-title {
      font: 800 20px Manrope;
      color: #0a1128;
      margin: 0 0 6px;
    }
    .newsletter-desc {
      font-size: 13px;
      line-height: 1.55;
      color: #64748b;
      margin: 0 0 18px;
    }
    .newsletter-form {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .newsletter-input {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 9999px;
      padding: 12px 18px;
      font-size: 13.5px;
      outline: none;
      color: #0f172a;
      transition: border-color 0.2s;
    }
    .newsletter-input:focus {
      border-color: #2563eb;
    }
    .btn-subscribe {
      background: #2563eb;
      color: #ffffff;
      border: none;
      border-radius: 9999px;
      padding: 12px 20px;
      font: 700 13.5px 'DM Sans';
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
    }
    .btn-subscribe:hover {
      background: #1d4ed8;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.38);
    }
    .newsletter-footnote {
      font-size: 11.5px;
      color: #94a3b8;
      margin: 12px 0 0;
      text-align: center;
    }

    /* RESPONSIVE DESIGN */
    @media (max-width: 1024px) {
      .blog-hero {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      .hero-right {
        height: 260px;
      }
      .main-content-split {
        grid-template-columns: 1fr;
      }
      .featured-card {
        grid-template-columns: 1fr;
      }
      .featured-img-wrap {
        min-height: 220px;
      }
    }

    @media (max-width: 768px) {
      .blog-showcase-container {
        padding: 24px 12px 45px;
      }
      .latest-cards-grid {
        grid-template-columns: 1fr;
      }
      .filter-sort-row {
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
      }
      .category-pills {
        overflow-x: auto;
        flex-wrap: nowrap;
        padding-bottom: 6px;
        -webkit-overflow-scrolling: touch;
      }
      .pill-btn {
        white-space: nowrap;
        flex-shrink: 0;
      }
      .sort-dropdown {
        justify-content: flex-end;
      }
      .hero-heading {
        font-size: clamp(28px, 6.8vw, 34px);
      }
      .hero-right {
        display: none;
      }
      .search-bar-wrap {
        max-width: 100%;
        width: 100%;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .blog-showcase-container, .blog-hero, .filter-sort-row, .featured-card, .latest-section, .trending-card, .newsletter-card {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
      .floating-badge, .glow-orb, .bulb-graphic, .bulb-halo, .paper-airplane {
        animation: none !important;
      }
      .featured-card, .mini-article-card, .trending-item {
        transition: none !important;
      }
    }
  `,
})
export class BlogShowcaseComponent implements AfterViewInit {
  @ViewChild('blogRoot') blogRoot?: ElementRef<HTMLElement>;
  isVisible = signal(false);

  searchQuery = '';
  selectedCategory = 'All Posts';
  sortBy = 'latest';
  subscribed = false;
  subscriberEmail = '';

  postsList: Post[] = posts;

  private observer?: IntersectionObserver;

  get featuredPost(): Post | undefined {
    return this.postsList.find((p) => p.featured) || this.postsList[0];
  }

  get trendingPosts(): Post[] {
    return this.postsList.slice(1, 5);
  }

  get filteredPosts(): Post[] {
    let list = this.postsList.filter((p) => !p.featured);

    if (this.selectedCategory !== 'All Posts') {
      list = list.filter(
        (p) => p.category.toLowerCase() === this.selectedCategory.toLowerCase()
      );
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    return list.slice(0, 3);
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            this.observer?.disconnect();
          }
        },
        { threshold: 0.08 }
      );
      if (this.blogRoot) this.observer.observe(this.blogRoot.nativeElement);
    } else {
      this.isVisible.set(true);
    }
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
  }

  subscribe(e: Event): void {
    e.preventDefault();
    if (!this.subscriberEmail) return;
    this.subscribed = true;
    setTimeout(() => {
      this.subscribed = false;
      this.subscriberEmail = '';
    }, 4000);
  }
}

@Component({
  selector: 'app-blog',
  imports: [CommonModule, HeaderComponent, FooterComponent, BlogShowcaseComponent],
  template: `
    <app-header></app-header>
    <main class="blog-page-wrap">
      <app-blog-showcase></app-blog-showcase>
    </main>
    <app-footer></app-footer>
  `,
  styles: `
    :host { display: block; animation: pageEnter 0.42s cubic-bezier(0.22,1,0.36,1) both; }
    @keyframes pageEnter { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:none} }
    .blog-page-wrap {
      background: #f8faff;
      min-height: 80vh;
    }
    @media (prefers-reduced-motion: reduce) { :host{animation:none} }
  `,
})
export class BlogComponent {
  posts = posts;
}

const contactPillars = [
  { icon: '🚀', title: 'New Projects', text: "We're excited to hear your ideas." },
  { icon: '🤝', title: 'Collaborations', text: "Let's create something great together." },
  { icon: '💬', title: 'Quick Response', text: "We'll get back to you soon." },
  { icon: '💙', title: 'Long-term Partnerships', text: 'Building better tomorrows together.' },
];
@Component({
  selector: 'app-contact-showcase',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-showcase">
      <!-- Background orbs -->
      <div class="orb orb1" aria-hidden="true"></div>
      <div class="orb orb2" aria-hidden="true"></div>
      <div class="orb orb3" aria-hidden="true"></div>
      <!-- Scribble notes -->
      <div class="scribble scribble-left" aria-hidden="true">Great Ideas<br/>Start with a<br/>Conversation</div>
      <div class="scribble scribble-right" aria-hidden="true">Let's<br/>Build<br/>Something<br/>Amazing</div>
      <!-- Paper plane -->
      <div class="plane-wrap" aria-hidden="true">
        <svg class="paper-plane" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 70 L70 10 L30 40 Z" fill="#3159f5" opacity="0.85"/>
          <path d="M30 40 L70 10 L50 55 Z" fill="#6183ff" opacity="0.7"/>
          <path d="M30 40 L50 55 L35 65 Z" fill="#3159f5" opacity="0.6"/>
        </svg>
        <svg class="plane-trail" viewBox="0 0 120 60" fill="none">
          <path d="M10 50 Q40 10 110 5" stroke="#3159f5" stroke-width="1.5" stroke-dasharray="6 5" fill="none" opacity="0.5"/>
          <circle cx="110" cy="5" r="3" fill="#8b5cf6"/>
        </svg>
      </div>
      <!-- Header -->
      <div class="contact-header">
        <div class="contact-badge">GET IN TOUCH</div>
        <h2 class="contact-title">Let's Work <span class="grad">Together</span></h2>
        <p class="contact-sub">Have a project in mind? We'd love to hear from you. Send us a message<br/>and we'll get back soon.</p>
      </div>
      <!-- Main panel -->
      <!-- Main panel: 3 columns -->
      <div class="contact-main">
        <!-- Left: Info -->
        <div class="contact-info-col">
          <div class="info-accent"></div>
          <h3 class="info-title">Contact Information</h3>
          <p class="info-sub">Reach out to us anytime. We're always open<br/>to new ideas, collaborations and opportunities.</p>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📍</div>
              <div>
                <div class="info-label">Our Location</div>
                <div class="info-val">Theni Rd, Kalavasal,<br/>Madurai, Tamil Nadu – 625010</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📞</div>
              <div>
                <div class="info-label">Call Us / WhatsApp</div>
                <div class="info-val">
                  <a href="tel:+919342597035" style="color:inherit;text-decoration:none;">+91 93425 97035</a><br/>
                  <a href="https://wa.me/919360004214" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;">+91 93600 04214 (WhatsApp)</a>
                </div>
              </div>
            </div>
            <div class="info-item info-item-clickable" (click)="openEmail($event)" title="Click to email info@build4big.com">
              <a href="mailto:info@build4big.com" class="info-icon" aria-label="Send email to info@build4big.com">✉️</a>
              <div>
                <a href="mailto:info@build4big.com" class="info-label email-trigger">Email Us</a>
                <div class="info-val">
                  <a href="mailto:info@build4big.com" class="email-val-link">info&#64;build4big.com</a>
                </div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🕐</div>
              <div>
                <div class="info-label">Working Hours</div>
                <div class="info-val">Mon – Sun: 9:00 AM – 5:00 PM</div>
              </div>
            </div>
          </div>
          <div class="social-row">
            <span class="social-label">Follow Us</span>
            <a class="social-btn" href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.22 8.22C14.37 8.22 13.48 9.24 12.99 9.98V8.5H9.62C9.66 9.5 9.62 19.5 9.62 19.5H12.99V13.36C12.99 13.02 13.02 12.69 13.12 12.45C13.39 11.78 14.01 11.09 15.04 11.09C16.39 11.09 17.07 12.12 17.07 13.63V19.5H20.44V13.02Z"/></svg>
            </a>
            <a class="social-btn" href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 17.64Z"/></svg>
            </a>
            <a class="social-btn" href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a class="social-btn" href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19C2 8.76 2 12 2 12s0 3.24.42 4.81a2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3L10 15Z"/></svg>
            </a>
          </div>
        </div>
        <!-- Center: Interactive Live Map Card with Design Chips -->
        <div class="contact-center-col">
          <div class="map-blob-container">
            <div class="float-chip chip1">💡 Ideas</div>
            <div class="float-chip chip2">👥 Collaboration</div>
            <div class="float-chip chip3">🚀 Opportunities</div>

            <div class="map-blob" #mapContainer>
              <iframe
                *ngIf="mapReady()"
                class="live-map-iframe"
                title="Build4Big Office Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=78.0775,9.9072,78.1175,9.9472&layer=mapnik&marker=9.9272,78.0975"
                loading="lazy"
              ></iframe>
              <div class="map-pin-overlay">
                <div class="map-pin">
                  <div class="pin-head"></div>
                  <div class="pin-stem"></div>
                </div>
              </div>
              <a
                class="map-badge"
                href="https://maps.google.com/?q=Theni+Rd,+Kalavasal,+Madurai,+Tamil+Nadu+625010"
                target="_blank"
                rel="noopener noreferrer"
                title="Open in Google Maps"
              >
                <span>Let'sConnect</span>
              </a>
            </div>
          </div>
        </div>
        <!-- Right: Form card -->
        <div class="contact-form-card">
          <div class="info-accent"></div>
          <h3 class="form-title">Send us a message</h3>
          <p class="form-sub">Tell us about your project or idea. We'll get back to you soon.</p>
          <div class="contact-form">
            <div class="field-wrap">
              <span class="field-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              <input class="field" type="text" placeholder="Your Name" aria-label="Your Name" [(ngModel)]="name" />
            </div>
            <div class="field-wrap">
              <span class="field-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </span>
              <input class="field" type="email" placeholder="Your Email" aria-label="Your Email" [(ngModel)]="email" />
            </div>
            <div class="field-wrap msg-wrap">
              <span class="field-icon top">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </span>
              <textarea class="field" placeholder="Your Message" aria-label="Your Message" rows="4" [(ngModel)]="message"></textarea>
            </div>
            <button class="send-btn" (click)="send()">
              <span>{{ sent ? 'Message Sent! 🎉' : 'Send Message' }}</span>
              <span *ngIf="!sent" class="send-arrow">→</span>
            </button>
          </div>
          <div class="privacy-note">
            <span>🔒</span>
            <span>We respect your privacy. Your information is safe with us.</span>
          </div>
        </div>
      </div>
      <!-- Bottom pillars -->
      <div class="contact-pillars">
        <div class="cpillar" *ngFor="let p of pillars">
          <div class="cpillar-icon">{{ p.icon }}</div>
          <div class="cpillar-body">
            <div class="cpillar-title">{{ p.title }}</div>
            <div class="cpillar-text">{{ p.text }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; }
    .contact-showcase {
      position: relative;
      overflow: hidden;
      padding: 16px 20px 18px;
      background: linear-gradient(160deg, #f0f4ff 0%, #fafbff 55%, #eef1ff 100%);
      opacity: 1;
      min-height: calc(100vh - 64px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    /* Orbs */
    .orb { position: absolute; border-radius: 50%; filter: blur(55px); opacity: 0.35; pointer-events: none; }
    .orb1 { width: 320px; height: 320px; background: radial-gradient(circle, #c7d7ff, #7ca4ff); top: -100px; left: -80px; animation: orbFloat 8s ease-in-out infinite; }
    .orb2 { width: 220px; height: 220px; background: radial-gradient(circle, #d4b8ff, #9f7cff); bottom: 60px; right: -60px; animation: orbFloat 11s ease-in-out infinite reverse; }
    .orb3 { width: 130px; height: 130px; background: radial-gradient(circle, #ff9fcf, #f472b6); top: 45%; left: 50%; animation: orbFloat 7s ease-in-out infinite 2s; }
    @keyframes orbFloat { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-22px) scale(1.06)} }
    /* Scribbles */
    .scribble {
      position: absolute;
      font-family: 'Caveat', cursive;
      font-size: 12px;
      color: #3159f5;
      line-height: 1.35;
      pointer-events: none;
      opacity: 0.75;
    }
    .scribble-left { top: 30px; left: 24px; transform: rotate(-5deg); }
    .scribble-right { top: 30px; right: 24px; transform: rotate(4deg); text-align: center; }
    /* Paper plane */
    .plane-wrap { position: absolute; top: 20px; right: 90px; pointer-events: none; animation: planeDrift 5s ease-in-out infinite; }
    .paper-plane { width: 38px; height: 38px; filter: drop-shadow(0 4px 10px #3159f535); }
    .plane-trail { width: 90px; height: 45px; position: absolute; top: 6px; right: 30px; }
    @keyframes planeDrift { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-8px) rotate(3deg)} }
    /* Header */
    .contact-header { text-align: center; margin-bottom: 12px; position: relative; z-index: 1; }
    .contact-badge {
      display: inline-block;
      border: 1.5px solid #b4c4f4;
      border-radius: 30px;
      padding: 3px 12px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.2px;
      color: #3159f5;
      margin-bottom: 4px;
      background: #fff;
    }
    .contact-title { font: 800 clamp(20px, 2.2vw, 28px)/1.15 Manrope; color: #080f2b; margin: 0 0 4px; }
    .grad { background: linear-gradient(135deg, #3159f5, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .contact-sub { font-size: 12px; color: #69708a; line-height: 1.4; margin: 0; }
    /* Main layout */
    .contact-main {
      display: grid;
      grid-template-columns: 1fr 0.92fr 1.15fr;
      gap: 16px;
      max-width: 1240px;
      width: 100%;
      margin: 0 auto;
      position: relative;
      z-index: 1;
      align-items: stretch;
    }
    /* Center column */
    .contact-center-col {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
    /* Info col */
    .contact-info-col {
      background: #fff;
      border-radius: 18px;
      padding: 18px 18px 14px;
      box-shadow: 0 4px 20px rgba(49,89,245,0.07);
      border: 1px solid #e8edff;
      display: flex;
      flex-direction: column;
    }
    .info-accent { width: 32px; height: 3px; background: #3159f5; border-radius: 2px; margin-bottom: 8px; }
    .info-title { font: 700 16.5px/1.2 Manrope; color: #080f2b; margin: 0 0 4px; }
    .info-sub { font-size: 11.5px; color: #69708a; line-height: 1.4; margin-bottom: 10px; }
    .info-list { display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .info-item { display: flex; gap: 10px; align-items: flex-start; }
    .info-icon {
      width: 28px; height: 28px; border-radius: 50%;
      background: #f0f4ff;
      display: flex; align-items: center; justify-content: center;
      font-size: 13.5px; flex-shrink: 0;
    }
    .info-label { font: 700 11.5px Manrope; color: #080f2b; margin-bottom: 1px; }
    .info-val { font-size: 11px; color: #69708a; line-height: 1.35; display: flex; flex-direction: column; gap: 4px; }
    .info-val a { display: inline-flex; align-items: center; min-height: 24px; padding: 2px 0; }
    .info-item-clickable {
      cursor: pointer;
      border-radius: 8px;
      padding: 3px 4px;
      margin: -3px -4px;
      transition: background 0.2s ease;
    }
    .info-item-clickable:hover {
      background: rgba(49, 89, 245, 0.05);
    }
    .info-item-clickable:hover .info-icon {
      background: #dbe7ff;
      transform: scale(1.08);
      transition: all 0.2s ease;
    }
    .email-trigger {
      display: inline-block;
      color: #080f2b;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .email-trigger:hover,
    .info-item-clickable:hover .email-trigger {
      color: #3159f5;
    }
    .email-val-link {
      color: #69708a;
      text-decoration: none;
      transition: color 0.2s ease, text-decoration 0.2s ease;
    }
    .email-val-link:hover,
    .info-item-clickable:hover .email-val-link {
      color: #3159f5;
      text-decoration: underline;
    }
    .social-row { display: flex; align-items: center; gap: 6px; margin: 10px 0 0; }
    .social-label { font: 700 11px Manrope; color: #080f2b; }
    .social-btn {
      width: 26px; height: 26px; border-radius: 6px;
      border: 1px solid #dde4f5;
      background: #fff;
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; color: #3159f5;
      text-decoration: none;
      transition: background 0.2s, color 0.2s;
    }
    .social-btn:hover { background: #3159f5; color: #fff; }
    /* Map blob container & Floating chips */
    .map-blob-container {
      position: relative;
      width: 100%;
      max-width: 260px;
      margin: 0 auto;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .map-blob {
      width: 210px;
      height: 210px;
      background: linear-gradient(135deg, #dbe7ff 0%, #c4d7ff 50%, #ebf2ff 100%);
      border-radius: 28px;
      position: relative;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding-bottom: 14px;
      box-shadow: 0 12px 30px rgba(49, 89, 245, 0.14);
      overflow: hidden;
      border: 2px solid #ffffff;
    }
    .live-map-iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      border: 0;
      opacity: 0.88;
      border-radius: 26px;
      filter: saturate(1.1) contrast(1.02);
      transition: opacity 0.3s ease;
    }
    .map-blob:hover .live-map-iframe {
      opacity: 1;
    }
    .map-pin-overlay {
      position: absolute;
      top: 22px;
      left: 50%;
      transform: translateX(-50%);
      pointer-events: none;
      z-index: 2;
    }
    .map-pin {
      animation: pinBounce 2s ease-in-out infinite;
    }
    .pin-head {
      width: 24px;
      height: 24px;
      background: #2563eb;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      margin: auto;
      box-shadow: 0 6px 14px rgba(37, 99, 235, 0.45);
    }
    .pin-stem {
      width: 3.5px;
      height: 13px;
      background: #2563eb;
      margin: 2px auto 0;
      border-radius: 0 0 4px 4px;
    }
    @keyframes pinBounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .map-badge {
      position: relative;
      z-index: 3;
      background: linear-gradient(135deg, #4338ca, #4f46e5);
      color: #ffffff;
      font: 700 11px Manrope, sans-serif;
      padding: 6px 14px;
      border-radius: 16px;
      text-align: center;
      text-decoration: none;
      box-shadow: 0 5px 16px rgba(67, 56, 202, 0.4);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      letter-spacing: 0.3px;
    }
    .map-badge:hover {
      transform: translateY(-2px) scale(1.04);
      box-shadow: 0 8px 20px rgba(67, 56, 202, 0.5);
    }
    .float-chip {
      position: absolute;
      background: #ffffff;
      border-radius: 10px;
      padding: 4px 10px;
      font-size: 10px;
      font-weight: 700;
      color: #080f2b;
      box-shadow: 0 4px 12px rgba(49, 89, 245, 0.12);
      white-space: nowrap;
      animation: chipFloat 3.2s ease-in-out infinite;
      z-index: 4;
      border: 1px solid #edf2f7;
    }
    .chip1 { top: -10px; left: -14px; animation-delay: 0s; }
    .chip2 { bottom: 10px; right: -18px; animation-delay: 1.1s; }
    .chip3 { bottom: -10px; left: 6px; animation-delay: 0.6s; }
    @keyframes chipFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }
    /* Form card matching design */
    .contact-form-card {
      background: #ffffff;
      border-radius: 20px;
      padding: 18px 22px 16px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 14px 38px rgba(49, 89, 245, 0.08), 0 2px 6px rgba(0, 0, 0, 0.04);
      position: relative;
      display: flex;
      flex-direction: column;
      transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.3s ease;
    }
    .contact-form-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 18px 45px rgba(49, 89, 245, 0.12);
    }
    .info-accent {
      width: 36px;
      height: 3.5px;
      background: #3b82f6;
      border-radius: 4px;
      margin-bottom: 10px;
    }
    .form-title {
      font: 800 20px/1.2 'Manrope', sans-serif;
      color: #080f2b;
      margin: 0 0 4px;
      letter-spacing: -0.02em;
    }
    .form-sub {
      font-size: 12px;
      color: #4b5563;
      line-height: 1.4;
      margin: 0 0 12px;
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .field-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #f8fafc;
      border: 1.5px solid #e2e8f0;
      border-radius: 11px;
      padding: 0 14px;
      height: 42px;
      transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
    }
    .field-wrap:focus-within {
      background: #ffffff;
      border-color: #3b82f6;
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
    }
    .field-wrap.msg-wrap {
      height: auto;
      min-height: 72px;
      align-items: flex-start;
      padding: 8px 14px;
    }
    .field-icon {
      font-size: 15px;
      color: #6366f1;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .field-icon.top {
      margin-top: 2px;
    }
    .field {
      flex: 1;
      background: none;
      border: none;
      outline: none;
      font: 500 13px 'DM Sans', sans-serif;
      color: #080f2b;
      width: 100%;
    }
    .field::placeholder {
      color: #94a3b8;
      font-weight: 400;
    }
    textarea.field {
      resize: none;
      line-height: 1.45;
    }
    .send-btn {
      width: fit-content;
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      padding: 9px 20px;
      font: 700 13px 'DM Sans', sans-serif;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
      box-shadow: 0 6px 18px rgba(37, 99, 235, 0.35);
      margin-top: 2px;
    }
    .send-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(37, 99, 235, 0.45);
    }
    .send-arrow {
      font-size: 15px;
      transition: transform 0.2s ease;
    }
    .send-btn:hover .send-arrow {
      transform: translateX(3px);
    }
    .privacy-note {
      font-size: 11px;
      color: #6b7280;
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
    }
    /* Pillars in 3D */
    .contact-pillars {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      max-width: 1280px;
      width: 100%;
      margin: 12px auto 0;
      position: relative;
      z-index: 1;
      perspective: 1000px;
      transition: max-width 0.25s ease;
    }
    .cpillar {
      background: #fff;
      border-radius: 12px;
      padding: 8px 12px;
      border: 1px solid #e8edff;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 12px rgba(49, 89, 245, 0.05);
      transform-style: preserve-3d;
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
    }
    .cpillar:hover {
      transform: perspective(600px) rotateX(4deg) translateY(-3px) translateZ(10px);
      box-shadow: 0 12px 28px rgba(49, 89, 245, 0.12);
      border-color: #3159f5;
    }
    .cpillar-icon {
      width: 30px; height: 30px;
      background: #f0f4ff;
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 14px;
      flex-shrink: 0;
      transform: translateZ(10px);
      transition: transform 0.22s ease;
    }
    .cpillar:hover .cpillar-icon {
      transform: translateZ(18px) scale(1.1);
    }
    .cpillar-body {
      transform: translateZ(8px);
    }
    .cpillar-title {
      font: 700 12px Manrope;
      color: #080f2b;
      margin-bottom: 1px;
    }
    .cpillar-text {
      font-size: 10px;
      color: #69708a;
      line-height: 1.3;
    }
    .cpillar:hover .cpillar-icon {
      transform: translateZ(24px) scale(1.12);
    }
    @media (min-width: 1440px) {
      .contact-main, .contact-pillars { max-width: 1400px; }
    }
    @media (min-width: 1680px) {
      .contact-main, .contact-pillars { max-width: 1620px; }
    }
    @media (min-width: 1920px) {
      .contact-main { max-width: 1840px; gap: 32px; }
      .contact-title { font-size: 40px; }
      .contact-sub { font-size: 15px; max-width: 660px; }
      .contact-info-col, .contact-form-card { padding: 26px 28px; border-radius: 22px; }
      .info-title, .form-title { font-size: 22px; }
      .info-sub, .form-sub { font-size: 13.5px; }
      .field-wrap { height: 48px; }
      .map-blob { width: 300px; height: 300px; }
      .map-blob-container { max-width: 350px; }
      .contact-pillars { max-width: 1840px; gap: 16px; margin-top: 20px; }
      .cpillar { padding: 14px 18px; border-radius: 16px; }
      .cpillar-title { font-size: 15px; }
      .cpillar-text { font-size: 12.5px; }
    }
    @media (min-width: 2400px) {
      .contact-main { width: 92%; max-width: 2360px; gap: 44px; }
      .contact-title { font-size: 48px; }
      .contact-sub { font-size: 17px; max-width: 800px; }
      .contact-info-col, .contact-form-card { padding: 34px 36px; border-radius: 26px; }
      .info-title, .form-title { font-size: 26px; }
      .info-sub, .form-sub { font-size: 15px; }
      .field-wrap { height: 54px; font-size: 15px; }
      .map-blob { width: 360px; height: 360px; }
      .map-blob-container { max-width: 420px; }
      .contact-pillars { width: 92%; max-width: 2360px; gap: 20px; margin-top: 24px; }
      .cpillar { padding: 18px 22px; border-radius: 18px; }
      .cpillar-title { font-size: 17px; }
      .cpillar-text { font-size: 14px; }
    }
    @media (min-width: 2800px) {
      .contact-main { width: 90%; max-width: 2640px; gap: 52px; }
      .contact-title { font-size: 54px; }
      .contact-sub { font-size: 19px; max-width: 900px; }
      .contact-info-col, .contact-form-card { padding: 40px 42px; border-radius: 30px; }
      .info-title, .form-title { font-size: 30px; }
      .info-sub, .form-sub { font-size: 17px; }
      .field-wrap { height: 60px; font-size: 17px; }
      .map-blob { width: 420px; height: 420px; }
      .map-blob-container { max-width: 480px; }
      .contact-pillars { width: 90%; max-width: 2640px; gap: 24px; margin-top: 28px; }
      .cpillar { padding: 22px 26px; border-radius: 22px; }
      .cpillar-title { font-size: 19px; }
      .cpillar-text { font-size: 15.5px; }
    }
    @media (max-width: 1200px) and (min-width: 1024px) {
      .contact-showcase { min-height: auto; padding: 28px 16px 32px; }
      .contact-main { grid-template-columns: 1fr 0.88fr 1.12fr; gap: 14px; }
      .map-blob { width: 195px; height: 195px; }
      .map-blob-container { max-width: 235px; }
      .contact-info-col, .contact-form-card { padding: 16px 14px; }
      .contact-pillars { grid-template-columns: repeat(4, 1fr); gap: 8px; }
    }
    @media (max-width: 1023px) and (min-width: 768px) {
      .contact-showcase { min-height: auto; padding: 26px 16px 30px; }
      .contact-main { grid-template-columns: 1fr 1fr; gap: 18px; }
      .contact-info-col { order: 1; }
      .contact-form-card { order: 2; }
      .contact-center-col {
        grid-column: 1 / -1;
        order: 3;
        margin: 8px auto 0;
      }
      .map-blob { width: 240px; height: 210px; }
      .map-blob-container { max-width: 280px; }
      .contact-pillars { grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .scribble { display: none; }
      .plane-wrap { display: none; }
    }
    @media (max-width: 767px) {
      .contact-showcase { padding: 20px 12px 24px; min-height: auto; }
      .contact-main { grid-template-columns: 1fr; gap: 16px; }
      .contact-info-col { order: 1; }
      .contact-form-card { order: 2; }
      .contact-center-col {
        order: 3;
        margin: 6px auto;
      }
      .map-blob { width: 220px; height: 200px; }
      .map-blob-container { max-width: 250px; }
      .float-chip { font-size: 9.5px; padding: 3px 6px; }
      .chip1 { left: 0; top: -6px; }
      .chip2 { right: 0; bottom: 6px; }
      .chip3 { left: 4px; bottom: -6px; }
      .contact-pillars { grid-template-columns: 1fr; gap: 8px; }
      .contact-title { font-size: clamp(20px, 6vw, 26px); }
      .contact-info-col, .contact-form-card { padding: 16px 14px; }
      .info-val { font-size: 11.5px; }
      .send-btn { width: 100%; justify-content: center; }
      .scribble { display: none; }
      .plane-wrap { display: none; }
      .cpillar, .contact-form-card { transform: none !important; }
    }
  `,
})
export class ContactShowcaseComponent implements AfterViewInit, OnDestroy {
  private analytics = inject(AnalyticsService);
  @ViewChild('mapContainer') mapContainer?: ElementRef<HTMLElement>;
  mapReady = signal(false);
  private mapObserver?: IntersectionObserver;
  pillars = contactPillars;
  name = '';
  email = '';
  message = '';
  sent = false;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver !== 'undefined' && this.mapContainer) {
      this.mapObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.mapReady.set(true);
            this.mapObserver?.disconnect();
          }
        },
        { rootMargin: '250px' }
      );
      this.mapObserver.observe(this.mapContainer.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.mapObserver?.disconnect();
  }

  readonly phone1 = '919360004214';
  readonly phone2 = '919342597035';

  send(): void {
    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) {
      return;
    }
    this.sent = true;

    const formattedMessage =
      `*New Inquiry via Build4Big Website*\n\n` +
      `👤 *Name:* ${this.name.trim()}\n` +
      `✉️ *Email:* ${this.email.trim()}\n` +
      `📝 *Message:*\n${this.message.trim()}\n\n` +
      `_Sent from build4big.com_`;

    const encoded = encodeURIComponent(formattedMessage);
    const url1 = `https://api.whatsapp.com/send?phone=${this.phone1}&text=${encoded}`;
    const url2 = `https://api.whatsapp.com/send?phone=${this.phone2}&text=${encoded}`;

    this.analytics.trackEvent('contact_form_submit', { method: 'whatsapp_enquiry_form' });
    // Automatically trigger WhatsApp for both numbers
    try {
      window.open(url1, '_blank');
    } catch (e) {}

    setTimeout(() => {
      try {
        window.open(url2, '_blank');
      } catch (e) {}
    }, 500);

    setTimeout(() => {
      this.sent = false;
      this.name = '';
      this.email = '';
      this.message = '';
    }, 4000);
  }

  openEmail(event?: Event): void {
    if (event) {
      const target = event.target as HTMLElement;
      if (target && target.tagName && target.tagName.toLowerCase() === 'a') {
        return;
      }
    }
    window.location.href = 'mailto:info@build4big.com';
  }
}
@Component({
  selector: 'app-contact',
  imports: [CommonModule, HeaderComponent, FooterComponent, ContactShowcaseComponent],
  template: `<app-header></app-header>
    <main>
      <app-contact-showcase></app-contact-showcase>
    </main>
    <app-footer></app-footer>`,
  styles: `:host{display:block;animation:pageEnter 0.42s cubic-bezier(0.22,1,0.36,1) both}
           @keyframes pageEnter{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
           @media(prefers-reduced-motion:reduce){:host{animation:none}}`,
})
export class ContactComponent {}
@Component({
  selector: 'app-landing',
  imports: [CommonModule, FooterComponent, HomeAboutPreviewComponent, ServicesShowcaseComponent, SolutionsShowcaseComponent, ContactShowcaseComponent, LandingSeoSectionComponent],
  template: `
    <main id="main-content">
    <div id="home">
      <header class="one-nav">
        <a href="#home" (click)="scrollToSection('home', $event)" class="menu-logo" aria-label="Build4Big home"><span class="brand-image"><img src="/build4big-mark.svg" alt="Build4Big 4B logo" /></span><span>Build4Big</span></a>
        <nav>
          <a href="#home" (click)="scrollToSection('home', $event)">Home</a>
          <a href="#about" (click)="scrollToSection('about', $event)">About</a>
          <a href="#services" (click)="scrollToSection('services', $event)">Product</a>
          <a href="#solutions" (click)="scrollToSection('solutions', $event)">Solutions</a>
          <a href="#contact" (click)="scrollToSection('contact', $event)">Contact</a>
        </nav>
        <a href="#contact" (click)="scrollToSection('contact', $event)">Get Started</a>
      </header>
      <!-- Interactive 3D Hero Section matching image -->
      <div class="hero-land-glow" (mousemove)="onHeroMouseMove($event)" (mouseleave)="onHeroMouseLeave()">
        <!-- Dynamic ambient cursor lighting & tech grid -->
        <div class="hero-ambient-lights">
          <div class="ambient-orb orb-cyan" [style.transform]="'translate(' + heroMouseX * -25 + 'px, ' + heroMouseY * -25 + 'px)'"></div>
          <div class="ambient-orb orb-blue" [style.transform]="'translate(' + heroMouseX * 30 + 'px, ' + heroMouseY * 30 + 'px)'"></div>
          <div class="ambient-orb orb-purple" [style.transform]="'translate(' + heroMouseX * -15 + 'px, ' + heroMouseY * 20 + 'px)'"></div>
          <div class="hero-cyber-grid"></div>
          <div class="hero-flow-wave"></div>
        </div>

        <!-- Main Hero Stage: Left Copy & Right 3D Visual -->
        <div class="container hero-interactive-stage">
          <!-- Left Column -->
          <div class="hero-text-col" [style.transform]="'translate3d(' + heroMouseX * 10 + 'px, ' + heroMouseY * 10 + 'px, 0)'">
            <div class="hero-pill-badge">
              <span class="pill-dot"></span>
              <span>Build4Big</span>
              <span class="pill-sep">•</span>
              <span>Madurai</span>
              <span class="pill-sep">•</span>
              <span>Tamil Nadu</span>
              <span class="pill-sep">•</span>
              <span>India</span>
            </div>

            <h1 class="hero-headline">
              Transforming<br />
              Ideas into<br />
              <span class="text-gradient">Digital Reality</span>
            </h1>

            <p class="hero-subtext">
              Build4Big is a full-stack website development, mobile app, custom software &amp; AI automation company in Madurai, Tamil Nadu — engineering high-ranking digital products for businesses across India.
            </p>

            <div class="hero-cta-btns">
              <a href="#contact" (click)="scrollToSection('contact', $event)" class="btn-hero-gradient">Get Started →</a>
              <button type="button" class="btn-hero-glass" (click)="openStoryModal()" title="Watch Build4Big Story Video">
                <span class="play-arrow" aria-hidden="true">▷</span> Watch Our Story
              </button>
            </div>

            <!-- Handwritten Designer Quote Note -->
            <div class="hero-quote-signature">
              <span class="script-text">Ideas Build Better Tomorrows</span>
              <svg class="quote-underline" width="130" height="16" viewBox="0 0 130 16" fill="none">
                <path d="M4 12C40 4 95 4 126 14" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            </div>
          </div>

          <!-- Right Column: 3D Holographic Sphere with Floating Glass Cards -->
          <div class="hero-visual-col" [style.transform]="'perspective(1100px) rotateY(' + heroMouseX * 10 + 'deg) rotateX(' + heroMouseY * -10 + 'deg)'">
            <!-- Central Holographic Globe & Orbits -->
            <div class="globe-system-wrap">
              <div class="orbit-glow-behind"></div>
              <div class="orbit-ring ring-1"></div>
              <div class="orbit-ring ring-2"></div>
              <div class="orbit-ring ring-3"></div>

              <div class="hologram-globe">
                <div class="globe-shimmer"></div>
                <div class="globe-energy-grid"></div>
                <!-- Original Build4Big 3D Brand Logo Inside Globe -->
                <div class="globe-core-mark">
                  <img src="build4big-logo-cutout.webp" alt="Build4Big Technology Solutions 4B" width="120" height="120" fetchpriority="high" decoding="async" class="mark-img-4b" />
                </div>
              </div>

              <!-- Satellite Radar Nodes (Exact matching icons: Target, Gear, Shield, Growth) -->
              <div class="orbit-node node-1" title="Target">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <div class="orbit-node node-2" title="Innovation">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              </div>
              <div class="orbit-node node-3" title="Security">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div class="orbit-node node-4" title="Analytics">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
              </div>
            </div>

            <!-- Floating Glass Card 1: AI Solutions (Top Left) -->
            <div class="chip-anchor chip-ai" [style.transform]="'translate3d(' + heroMouseX * -15 + 'px, ' + heroMouseY * -15 + 'px, 35px)'">
              <div class="glass-chip anim-chip-1">
                <div class="chip-icon icon-bulb">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-7 7c0 3.03 1.8 5.65 4.38 6.78.38.16.62.54.62.95V18h4v-1.27c0-.41.24-.79.62-.95C17.2 14.65 19 12.03 19 9a7 7 0 0 0-7-7z"/></svg>
                </div>
                <div class="chip-text">
                  <strong>AI Solutions</strong>
                  <small>Turn Ideas into Intelligence</small>
                </div>
              </div>
            </div>

            <!-- Floating Glass Card 2: Product Innovation (Top Right) -->
            <div class="chip-anchor chip-innovation" [style.transform]="'translate3d(' + heroMouseX * 18 + 'px, ' + heroMouseY * -12 + 'px, 45px)'">
              <div class="glass-chip anim-chip-2">
                <div class="chip-icon icon-rocket">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4.5c1.45-1.47 4.5-2 4.5-2"/><path d="M12 15v5s3.03-.55 4.5-2c1.47-1.45 2-4.5 2-4.5"/></svg>
                </div>
                <div class="chip-text">
                  <strong>Product Innovation</strong>
                  <small>Build What Matters</small>
                </div>
              </div>
            </div>

            <!-- Floating Glass Card 3: Business Strategy (Bottom Left) -->
            <div class="chip-anchor chip-strategy" [style.transform]="'translate3d(' + heroMouseX * -18 + 'px, ' + heroMouseY * 15 + 'px, 30px)'">
              <div class="glass-chip anim-chip-3">
                <div class="chip-icon icon-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/><path d="M4 8l6-4 7 3 4-4"/></svg>
                </div>
                <div class="chip-text">
                  <strong>Business Strategy</strong>
                  <small>Plan for a Bigger Future</small>
                </div>
              </div>
            </div>

            <!-- Floating Glass Card 4: Dedicated Support (Bottom Right) -->
            <div class="chip-anchor chip-support" [style.transform]="'translate3d(' + heroMouseX * 16 + 'px, ' + heroMouseY * 18 + 'px, 25px)'">
              <div class="glass-chip anim-chip-4">
                <div class="chip-icon icon-users">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div class="chip-text">
                  <strong>Dedicated Support</strong>
                  <small>Your Growth Our Priority</small>
                </div>
              </div>
            </div>
          </div>
        </div>


        <!-- Bottom Glass Running Marquee Bar matching Image 1 & 2 -->
        <div class="container hero-workflow-container">
          <div class="hero-marquee-bar" aria-label="Build4Big Core Features">
            <div class="marquee-edge edge-left"></div>
            <div class="marquee-edge edge-right"></div>
            <div class="hero-marquee-track">
              <div class="hero-marquee-set" *ngFor="let _ of [0, 1]">
                <div class="marquee-item" *ngFor="let item of features">
                  <div class="wf-icon" [ngClass]="{
                    'icon-bulb': item.title === 'Innovate',
                    'icon-cloud': item.title === 'Transform',
                    'icon-gear': item.title === 'Automate',
                    'icon-exp': item.title === 'Digital Experiences',
                    'icon-dev': item.title === 'Develop',
                    'icon-grow': item.title === 'Grow' || item.title === 'Scale',
                    'icon-rocket': item.title === 'Build',
                    'icon-sparkle': item.title === 'Create'
                  }">
                    <span class="wf-symbol">{{ item.icon }}</span>
                  </div>
                  <div class="wf-content">
                    <strong class="wf-title">{{ item.title }}</strong>
                    <span class="wf-sub">{{ item.description }}</span>
                  </div>
                  <div class="wf-sep"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Story Video Modal -->
      <div
        *ngIf="isStoryModalOpen()"
        class="story-modal-overlay"
        (click)="closeStoryModal()"
        tabindex="0"
      >
        <!-- Floating Close Button on top-right of screen for instant access -->
        <button
          type="button"
          class="story-floating-close-btn"
          (click)="closeStoryModal()"
          title="Close Video (Esc)"
          aria-label="Close Video"
        >
          <span class="close-x">✕</span>
          <span class="close-txt">CLOSE</span>
        </button>

        <div class="story-modal-card" (click)="$event.stopPropagation()">
          <!-- Modal Header -->
          <div class="story-modal-header">
            <div class="story-header-left">
              <span class="story-modal-badge">
                <span class="live-dot"></span>
                <span>BUILD4BIG PREMIERE</span>
              </span>
              <h3 class="story-modal-title">Transforming Ideas into Digital Reality</h3>
            </div>
            <!-- Prominent Header Close Button -->
            <button
              type="button"
              class="story-modal-close-prominent"
              (click)="closeStoryModal()"
              aria-label="Close video player"
            >
              <span class="close-x-mark">✕</span>
              <span class="close-text">Close Video</span>
            </button>
          </div>

          <!-- Video Player Screen Viewport -->
          <div class="story-player-viewport" (click)="togglePlayPause()">
            <!-- Native HTML5 Video if user uploaded custom mp4 -->
            <video
              #storyVideoEl
              *ngIf="useNativeVideo()"
              src="build4big-story.mp4"
              controls
              autoplay
              playsinline
              class="story-native-video"
              (error)="onNativeVideoError()"
              (click)="$event.stopPropagation()"
            ></video>

            <!-- Cinematic Motion Story Player (Interactive Video Experience) -->
            <div *ngIf="!useNativeVideo()" class="story-motion-player">
              <!-- Live Video Camera HUD Overlay -->
              <div class="video-hud-overlay">
                <div class="video-hud-top">
                  <div class="rec-indicator" [class.is-live]="isPlaying()">
                    <span class="rec-red-dot"></span>
                    <span class="rec-text">REC</span>
                    <span class="rec-timecode">00:{{ formattedCurrentTime() }}:00</span>
                  </div>
                  <div class="video-hud-right">
                    <div class="audio-wave-bars" [class.is-playing]="isPlaying()">
                      <span class="wave-bar wb1"></span>
                      <span class="wave-bar wb2"></span>
                      <span class="wave-bar wb3"></span>
                      <span class="wave-bar wb4"></span>
                      <span class="wave-bar wb5"></span>
                      <span class="wave-bar wb6"></span>
                    </div>
                    <span class="video-spec-pill">4K UHD • 60 FPS</span>
                  </div>
                </div>

                <!-- Video Scanlines & Cinematic Light Flare Sweep -->
                <div class="video-scanlines"></div>
                <div class="video-laser-sweep"></div>
              </div>

              <!-- Center Big Play Indicator if paused -->
              <div *ngIf="!isPlaying()" class="center-play-overlay">
                <div class="center-play-disc">
                  <span class="center-play-triangle">▶</span>
                </div>
                <span class="center-play-caption">Click to Resume Video</span>
              </div>

              <!-- Scene 1: Brand Intro (Animated running scene) -->
              <div *ngIf="currentScene() === 0" class="motion-scene scene-brand" [class.scene-active]="isPlaying()">
                <div class="scene-ambient-glow"></div>
                <div class="scene-energy-vortex"></div>
                <div class="scene-logo-hero">
                  <div class="logo-energy-halo"></div>
                  <div class="logo-orbit-dots">
                    <span class="orbit-dot od1"></span>
                    <span class="orbit-dot od2"></span>
                    <span class="orbit-dot od3"></span>
                  </div>
                  <img src="build4big-logo-cutout.webp" alt="Build4Big" width="84" height="84" loading="lazy" decoding="async" class="scene-brand-img" />
                </div>
                <div class="scene-content">
                  <span class="scene-pill">CHAPTER 01 • OUR ORIGIN & VISION</span>
                  <h2 class="scene-headline">Building Ideas into <span class="scene-accent">Digital Reality</span></h2>
                  <p class="scene-sub">We engineer high-impact digital experiences, bespoke enterprise software, and scalable modern web platforms.</p>
                  <div class="scene-tech-ticker">
                    <span class="ticker-tag">✦ Modern Cloud Architectures</span>
                    <span class="ticker-tag">⚡ Ultra-Fast Performance</span>
                    <span class="ticker-tag">🤖 Next-Gen Intelligence</span>
                  </div>
                </div>
              </div>

              <!-- Scene 2: Digital Solutions -->
              <div *ngIf="currentScene() === 1" class="motion-scene scene-solutions" [class.scene-active]="isPlaying()">
                <div class="scene-ambient-glow"></div>
                <span class="scene-badge-pill">CHAPTER 02 • CORE DIGITAL CAPABILITIES</span>
                <h2 class="scene-headline">Engineering at <span class="scene-accent">Peak Velocity</span></h2>
                <div class="scene-cards-grid">
                  <div class="scene-feature-chip chip-card-1">
                    <div class="chip-beam-highlight"></div>
                    <span class="chip-emoji">⚡</span>
                    <strong>Next-Gen Web Platforms</strong>
                    <small>High-performance Angular, modern micro-frontends & cloud APIs</small>
                    <span class="chip-tag-live">99.9% Uptime SLA</span>
                  </div>
                  <div class="scene-feature-chip chip-card-2">
                    <div class="chip-beam-highlight"></div>
                    <span class="chip-emoji">📱</span>
                    <strong>Native & Cross-Mobile</strong>
                    <small>Fluid, intuitive iOS and Android applications built for scale</small>
                    <span class="chip-tag-live">60 FPS Native UX</span>
                  </div>
                  <div class="scene-feature-chip chip-card-3">
                    <div class="chip-beam-highlight"></div>
                    <span class="chip-emoji">☁️</span>
                    <strong>Cloud Infrastructure</strong>
                    <small>Enterprise serverless pipelines, auto-scaling & robust security</small>
                    <span class="chip-tag-live">Sub-Second Latency</span>
                  </div>
                </div>
              </div>

              <!-- Scene 3: AI & Automation -->
              <div *ngIf="currentScene() === 2" class="motion-scene scene-ai" [class.scene-active]="isPlaying()">
                <div class="scene-ambient-glow"></div>
                <span class="scene-badge-pill">CHAPTER 03 • AI & AUTOMATION ENGINE</span>
                <h2 class="scene-headline">Next-Level <span class="scene-gradient">Intelligent Systems</span></h2>
                <div class="scene-ai-robot-wrap">
                  <div class="robot-pulse-aura"></div>
                  <div class="robot-laser-scanner"></div>
                  <svg viewBox="0 0 100 80" class="scene-robot-svg">
                    <rect x="25" y="20" width="50" height="38" rx="14" fill="#0c2358" stroke="#00e5ff" stroke-width="2.8"/>
                    <circle cx="40" cy="38" r="5" fill="#00e5ff" class="robot-eye"/>
                    <circle cx="60" cy="38" r="5" fill="#00e5ff" class="robot-eye"/>
                    <line x1="36" y1="38" x2="64" y2="38" stroke="#00e5ff" stroke-width="2" class="robot-visor-line"/>
                    <path d="M42 49 Q50 54 58 49" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" fill="none"/>
                  </svg>
                </div>
                <div class="ai-live-prompt-badge">
                  <span class="ai-typing-dot"></span>
                  <span>AI Engine: Automating workflows, predictive intelligence & custom agents</span>
                </div>
              </div>

              <!-- Scene 4: Our Vision & Values -->
              <div *ngIf="currentScene() === 3" class="motion-scene scene-values" [class.scene-active]="isPlaying()">
                <div class="scene-ambient-glow"></div>
                <span class="scene-badge-pill">CHAPTER 04 • BUILT FOR SUCCESS</span>
                <h2 class="scene-headline">Why Growing Businesses <span class="scene-accent">Trust Us</span></h2>
                <div class="scene-values-row">
                  <div class="val-pod val-pod-1">
                    <span class="val-num">01</span>
                    <h4>Purpose Driven</h4>
                    <p>Understanding the exact business goals and pain points before writing code.</p>
                  </div>
                  <div class="val-pod val-pod-2">
                    <span class="val-num">02</span>
                    <h4>Quality & Security</h4>
                    <p>Clean architecture, zero security compromises, and frictionless user flows.</p>
                  </div>
                  <div class="val-pod val-pod-3">
                    <span class="val-num">03</span>
                    <h4>Growth Partnership</h4>
                    <p>Scaling side-by-side with your company from MVP to enterprise powerhouse.</p>
                  </div>
                </div>
              </div>

              <!-- Scene 5: Launch CTA -->
              <div *ngIf="currentScene() === 4" class="motion-scene scene-cta" [class.scene-active]="isPlaying()">
                <div class="scene-ambient-glow"></div>
                <span class="scene-badge-pill">CHAPTER 05 • START TODAY</span>
                <h2 class="scene-headline">Let's Build Something <span class="scene-accent">Big Together</span></h2>
                <p class="scene-sub">Ready to transform your ideas into industry-leading software solutions?</p>
                <div class="scene-actions" (click)="$event.stopPropagation()">
                  <a href="#contact" (click)="goToContactFromVideo($event)" class="scene-btn-primary">Get In Touch Now →</a>
                  <button type="button" (click)="restartStory()" class="scene-btn-replay">↺ Replay Video</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Video Player Timeline & Controls Bar -->
          <div class="story-controls-bar">
            <!-- Play/Pause Button -->
            <button
              type="button"
              class="ctrl-btn-play"
              (click)="togglePlayPause()"
              [title]="isPlaying() ? 'Pause Video' : 'Play Video'"
              [attr.aria-label]="isPlaying() ? 'Pause' : 'Play'"
            >
              <span *ngIf="!isPlaying()">▶</span>
              <span *ngIf="isPlaying()">❚❚</span>
            </button>

            <!-- Time Display -->
            <span class="ctrl-time-label">{{ formattedCurrentTime() }} / {{ formattedTotalTime() }}</span>

            <!-- Progress Scrub Bar -->
            <div class="ctrl-scrubber-track" (click)="onScrubClick($event)" title="Click to scrub">
              <div class="ctrl-scrubber-fill" [style.width]="progressPercent() + '%'"></div>
              <div class="ctrl-scrubber-thumb" [style.left]="progressPercent() + '%'"></div>
            </div>

            <!-- Scene Jump Pills -->
            <div class="ctrl-scene-pills">
              <button
                type="button"
                *ngFor="let s of storyScenes; let idx = index"
                class="scene-pill-btn"
                [class.is-active]="currentScene() === idx"
                (click)="goToScene(idx)"
              >
                {{ s.title }}
              </button>
            </div>
          </div>

          <!-- Modal Footer Note -->
          <div class="story-modal-footer">
            <span class="video-tip">
              💡 <strong>Custom Video:</strong> Place any <code>build4big-story.mp4</code> into the <code>public/</code> folder, and it will play automatically!
            </span>
          </div>
        </div>
      </div>
    </div>
    <app-home-about-preview></app-home-about-preview>
    <section id="services" class="landing-services-wrap">
      @defer (on viewport) {
        <app-services-showcase></app-services-showcase>
      } @placeholder {
        <div style="min-height: 520px; background: #f8faff;"></div>
      }
    </section>
    <section id="solutions" class="landing-solutions-wrap">
      @defer (on viewport) {
        <app-solutions-showcase></app-solutions-showcase>
      } @placeholder {
        <div style="min-height: 520px; background: #ffffff;"></div>
      }
    </section>
    <section id="contact" class="landing-contact-wrap">
      @defer (on viewport) {
        <app-contact-showcase></app-contact-showcase>
      } @placeholder {
        <div style="min-height: 520px; background: #f4f7ff;"></div>
      }
    </section>
    <app-landing-seo-section></app-landing-seo-section>
    </main>
    <app-footer></app-footer>
  `,
  styles: `
    app-home-about-preview, .landing-services-wrap, .landing-solutions-wrap, .landing-contact-wrap, app-landing-seo-section {
      display: block;
    }
    @media (max-width: 768px) {
      .ambient-orb { filter: blur(45px) !important; }
      .hero-cyber-grid { animation: none !important; }
    }
    .one-nav{height:76px;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:0 max(24px,calc((100vw - 1280px)/2));background:#fff;position:sticky;top:0;z-index:9}.one-nav>a{font:800 16px Manrope;color:#080f2b;text-decoration:none;flex-shrink:0}.one-nav>a:last-child{background:#3159f5;color:#fff;padding:12px 18px;border-radius:10px;font:700 12px 'DM Sans';white-space:nowrap}.one-nav nav{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}.one-nav nav a{font-size:12px;font-weight:700;color:#111936;text-decoration:none;white-space:nowrap}.one-nav nav a:hover{color:#3159f5}
    @media (min-width: 1440px) {
      .one-nav { padding: 0 max(32px, calc((100vw - 1400px)/2)); }
    }
    @media (min-width: 1680px) {
      .one-nav { padding: 0 max(40px, calc((100vw - 1620px)/2)); }
    }
    @media (min-width: 1920px) {
      .one-nav { padding: 0 max(48px, calc((100vw - 1840px)/2)); height: 82px; }
    }
    @media (min-width: 2400px) {
      .one-nav { padding: 0 max(60px, calc((100vw - 2360px)/2)); height: 86px; }
    }
    @media (min-width: 2800px) {
      .one-nav { padding: 0 max(72px, calc((100vw - 2640px)/2)); height: 90px; }
    }
    @media (max-width: 768px) {
      .one-nav { height: 64px; padding: 0 16px; gap: 12px; }
      .one-nav > a.menu-logo span:last-child { font-size: 15px; }
      .one-nav nav { gap: 12px; }
      .one-nav nav a { font-size: 11.5px; }
      .one-nav > a:last-child { padding: 9px 14px; font-size: 11.5px; }
    }
    @media (max-width: 580px) {
      .one-nav nav { display: none; }
      .one-nav { justify-content: space-between; }
    }

    /* Interactive 3D Hero Section matching image */
    .hero-land-glow {
      position: relative;
      background: radial-gradient(circle at 74% 38%, #0d2876 0%, #041038 42%, #02071b 100%);
      color: #ffffff;
      padding: 18px 0 14px;
      overflow: hidden;
      min-height: calc(100vh - 64px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    /* Ambient Cursor Lighting & Background Grid */
    .hero-ambient-lights {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
      z-index: 0;
    }
    .ambient-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.55;
      transition: transform 0.22s cubic-bezier(0.1, 0.9, 0.2, 1);
    }
    .orb-cyan {
      top: -12%;
      left: 18%;
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, rgba(0, 160, 255, 0.45), transparent 70%);
    }
    .orb-blue {
      top: 12%;
      right: -5%;
      width: 680px;
      height: 680px;
      background: radial-gradient(circle, rgba(0, 210, 255, 0.38), rgba(65, 80, 250, 0.28) 45%, transparent 75%);
    }
    .orb-purple {
      bottom: -15%;
      left: -8%;
      width: 580px;
      height: 580px;
      background: radial-gradient(circle, rgba(14, 165, 233, 0.28), transparent 70%);
    }
    .hero-cyber-grid {
      position: absolute;
      inset: -40% -20% -10% -20%;
      background-image: 
        linear-gradient(rgba(0, 210, 255, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 210, 255, 0.1) 1px, transparent 1px);
      background-size: 55px 55px;
      transform: perspective(600px) rotateX(65deg);
      transform-origin: 50% 100%;
      animation: gridDrift3D 20s linear infinite;
      opacity: 0.65;
    }
    @keyframes gridDrift3D {
      0% { background-position: 0 0; }
      100% { background-position: 0 550px; }
    }
    .hero-flow-wave {
      position: absolute;
      bottom: -30px;
      left: 0;
      width: 100%;
      height: 420px;
      background: 
        radial-gradient(ellipse at 8% 85%, rgba(0, 140, 255, 0.38) 0%, transparent 55%),
        radial-gradient(ellipse at 40% 95%, rgba(0, 80, 220, 0.22) 0%, transparent 60%);
      opacity: 0.9;
    }

    /* Main Stage Layout */
    .hero-interactive-stage {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1.05fr 1.15fr;
      align-items: center;
      gap: 24px;
      width: 100%;
      max-width: 1280px;
      margin: auto;
      padding: 0 max(24px, env(safe-area-inset-right, 0px)) 0 max(24px, env(safe-area-inset-left, 0px));
      box-sizing: border-box;
      transition: max-width 0.25s ease;
    }

    /* Left Text Column */
    .hero-text-col {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      transition: transform 0.22s cubic-bezier(0.1, 0.9, 0.2, 1);
    }
    .hero-pill-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(0, 140, 255, 0.12);
      border: 1px solid rgba(0, 195, 255, 0.35);
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.6px;
      color: #00d2ff;
      margin-bottom: 12px;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 16px rgba(0, 140, 255, 0.2);
    }
    .pill-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #00e1ff;
      box-shadow: 0 0 8px #00e1ff;
    }
    .pill-sep {
      color: rgba(0, 210, 255, 0.5);
      font-size: 10px;
    }
    .hero-headline {
      font: 800 clamp(32px, 3.4vw, 48px)/1.12 'Manrope', sans-serif;
      letter-spacing: -0.04em;
      margin: 0 0 14px;
      color: #ffffff;
      text-shadow: 0 4px 30px rgba(0, 8, 40, 0.8);
    }
    .hero-headline .text-gradient {
      background: linear-gradient(135deg, #00d2ff 0%, #3a7bd5 50%, #00d2ff 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: textShine 4s linear infinite;
      display: inline-block;
    }
    @keyframes textShine {
      0% { background-position: 0% 50%; }
      100% { background-position: 200% 50%; }
    }
    .text-gradient {
      background: linear-gradient(135deg, #00d9ff 0%, #3a88ff 55%, #a855f7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: inline-block;
    }
    .hero-subtext {
      font-size: 14px;
      line-height: 1.6;
      color: #a3bddf;
      max-width: 440px;
      margin: 0 0 20px;
    }
    .hero-cta-btns {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .btn-hero-gradient {
      position: relative;
      background: linear-gradient(135deg, #0052cc, #0284c7);
      color: #ffffff;
      font: 700 13.5px Manrope, sans-serif;
      padding: 10px 22px;
      border-radius: 25px;
      text-decoration: none;
      box-shadow: 0 8px 24px rgba(0, 110, 255, 0.45), 0 0 14px rgba(0, 210, 255, 0.25);
      transition: all 0.25s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      overflow: hidden;
      animation: ctaPulseGlow 4s ease-in-out infinite;
    }
    .btn-hero-gradient::after {
      content: '';
      position: absolute;
      top: -50%;
      left: -60%;
      width: 40%;
      height: 200%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
      transform: rotate(25deg);
      animation: btnSweep 4.5s ease-in-out infinite;
    }
    @keyframes ctaPulseGlow {
      0%, 100% { box-shadow: 0 8px 24px rgba(0, 110, 255, 0.45), 0 0 14px rgba(0, 210, 255, 0.25); }
      50% { box-shadow: 0 12px 32px rgba(0, 140, 255, 0.65), 0 0 22px rgba(0, 220, 255, 0.45); }
    }
    @keyframes btnSweep {
      0% { left: -60%; }
      20%, 100% { left: 160%; }
    }
    .btn-hero-gradient:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(0, 160, 255, 0.65);
    }
    .btn-hero-glass {
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.24);
      backdrop-filter: blur(12px);
      color: #ffffff;
      font: 700 13.5px Manrope, sans-serif;
      padding: 10px 20px;
      border-radius: 25px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.25s ease;
    }
    .btn-hero-glass:hover {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(0, 190, 255, 0.5);
      transform: translateY(-2px);
    }
    .play-arrow {
      color: #00e1ff;
      font-size: 13px;
    }

    /* Right Visual Column */
    .hero-visual-col {
      position: relative;
      height: 380px;
      display: flex;
      align-items: center;
      justify-content: center;
      transform-style: preserve-3d;
      transition: transform 0.2s cubic-bezier(0.1, 0.9, 0.2, 1);
    }

    /* Globe & Holographic Orbits */
    .globe-system-wrap {
      position: relative;
      width: 250px;
      height: 250px;
      display: flex;
      align-items: center;
      justify-content: center;
      transform-style: preserve-3d;
    }
    .orbit-glow-behind {
      position: absolute;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 170, 255, 0.35) 0%, rgba(0, 90, 255, 0.15) 50%, transparent 70%);
      filter: blur(24px);
      pointer-events: none;
    }
    .orbit-ring {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }
    .ring-1 {
      width: 360px;
      height: 200px;
      transform: rotate(-25deg);
      border: 1.5px solid rgba(0, 210, 255, 0.45);
      box-shadow: 0 0 16px rgba(0, 190, 255, 0.28);
      animation: orbitSpinRing1 24s linear infinite;
    }
    .ring-2 {
      width: 380px;
      height: 180px;
      transform: rotate(32deg);
      border: 1px solid rgba(60, 130, 255, 0.42);
      box-shadow: 0 0 16px rgba(40, 120, 255, 0.22);
      animation: orbitSpinRing2 30s linear infinite reverse;
    }
    .ring-3 {
      width: 300px;
      height: 300px;
      border: 1px solid rgba(0, 230, 255, 0.24);
      animation: pulseGlobeGlow 4.5s ease-in-out infinite;
    }
    @keyframes orbitSpinRing1 {
      from { transform: rotate(-25deg) rotate(0deg); }
      to { transform: rotate(-25deg) rotate(360deg); }
    }
    @keyframes orbitSpinRing2 {
      from { transform: rotate(32deg) rotate(0deg); }
      to { transform: rotate(32deg) rotate(360deg); }
    }
    @keyframes pulseGlobeGlow {
      0%, 100% { transform: scale(1); opacity: 0.5; }
      50% { transform: scale(1.04); opacity: 0.85; }
    }

    /* 3D Holographic Sphere */
    .hologram-globe {
      width: 230px;
      height: 230px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 28%, #0099ff 0%, #004ecc 45%, #021142 85%);
      box-shadow: 
        0 0 50px rgba(0, 170, 255, 0.85),
        inset 0 0 40px rgba(0, 230, 255, 0.8),
        inset -10px -10px 35px rgba(0, 20, 90, 0.95);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      animation: globeDrift 5s ease-in-out infinite;
    }
    .globe-shimmer {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: radial-gradient(circle at 75% 80%, rgba(0, 240, 255, 0.45) 0%, transparent 50%);
      pointer-events: none;
    }
    .globe-energy-grid {
      position: absolute;
      inset: -50%;
      background: conic-gradient(from 0deg at 50% 50%, rgba(0, 220, 255, 0.45) 0deg, transparent 60deg, transparent 300deg, rgba(0, 220, 255, 0.45) 360deg);
      animation: sweepRadar 8s linear infinite;
      pointer-events: none;
    }
    @keyframes sweepRadar {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes globeDrift {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-8px) scale(1.02); }
    }

    .globe-core-mark {
      position: relative;
      z-index: 2;
      width: 120px;
      height: 120px;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: markBob 4s ease-in-out infinite;
    }
    .mark-img-4b {
      width: 120px;
      height: 120px;
      object-fit: contain;
      filter: drop-shadow(0 0 24px rgba(0, 220, 255, 0.95)) drop-shadow(0 0 10px rgba(0, 110, 255, 0.95));
      user-select: none;
      pointer-events: none;
    }
    @keyframes markBob {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-5px) scale(1.04); }
    }

    /* Satellite Mini Radar Nodes */
    .orbit-node {
      position: absolute;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(7, 24, 75, 0.92);
      border: 1.5px solid rgba(0, 210, 255, 0.65);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #38bdf8;
      box-shadow: 0 0 16px rgba(0, 190, 255, 0.55);
      z-index: 3;
      animation: nodeFloat 3.5s ease-in-out infinite;
    }
    .orbit-node svg {
      width: 16px;
      height: 16px;
    }
    .node-1 { top: 10px; left: 50px; animation-delay: 0.2s; }
    .node-2 { top: 22px; right: 30px; animation-delay: 1.1s; }
    .node-3 { bottom: 25px; left: 40px; animation-delay: 0.7s; }
    .node-4 { bottom: 30px; right: 35px; animation-delay: 1.6s; }
    @keyframes nodeFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-7px); }
    }

    /* Floating Glass Cards in 3D Space */
    .chip-anchor {
      position: absolute;
      z-index: 4;
      pointer-events: auto;
      transform-style: preserve-3d;
      transition: transform 0.22s cubic-bezier(0.1, 0.9, 0.2, 1);
    }
    .chip-ai { top: 10px; left: 0; transform: translate3d(0, 0, 52px); }
    .chip-innovation { top: 15px; right: 0; transform: translate3d(0, 0, 36px); }
    .chip-strategy { bottom: 20px; left: 0; transform: translate3d(0, 0, 56px); }
    .chip-support { bottom: 28px; right: 5px; transform: translate3d(0, 0, 42px); }

    .glass-chip {
      background: rgba(10, 28, 80, 0.82);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1.5px solid rgba(0, 190, 255, 0.45);
      border-radius: 14px;
      padding: 8px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 165px;
      transform-style: preserve-3d;
      box-shadow: 
        0 14px 34px rgba(0, 8, 38, 0.75),
        0 0 20px rgba(0, 170, 255, 0.25),
        inset 0 1px 0 rgba(255, 255, 255, 0.25);
      cursor: default;
      transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    }
    .glass-chip:hover {
      border-color: #00e1ff;
      box-shadow: 
        0 22px 55px rgba(0, 150, 255, 0.55),
        0 0 30px rgba(0, 225, 255, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.4);
      transform: translateZ(24px) scale(1.06) !important;
    }
    .glass-chip .chip-icon {
      transform: translateZ(14px);
    }
    .glass-chip .chip-text-wrap {
      transform: translateZ(10px);
    }

    .anim-chip-1 { animation: chipLevitate1 5.4s ease-in-out infinite; }
    .anim-chip-2 { animation: chipLevitate2 6.0s ease-in-out infinite 0.8s; }
    .anim-chip-3 { animation: chipLevitate3 5.7s ease-in-out infinite 1.6s; }
    .anim-chip-4 { animation: chipLevitate4 6.4s ease-in-out infinite 2.2s; }

    @keyframes chipLevitate1 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-7px) rotate(0.6deg); }
    }
    @keyframes chipLevitate2 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-8px) rotate(-0.8deg); }
    }
    @keyframes chipLevitate3 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(-0.5deg); }
    }
    @keyframes chipLevitate4 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-7px) rotate(0.7deg); }
    }

    .chip-icon {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      animation: chipIconPulse 3.5s ease-in-out infinite;
    }
    @keyframes chipIconPulse {
      0%, 100% { transform: scale(1); filter: drop-shadow(0 0 3px currentColor); }
      50% { transform: scale(1.08); filter: drop-shadow(0 0 10px currentColor); }
    }
    .chip-icon svg {
      width: 16px;
      height: 16px;
    }
    .icon-bulb {
      background: linear-gradient(135deg, rgba(130, 60, 255, 0.45), rgba(70, 15, 180, 0.25));
      border: 1px solid rgba(160, 90, 255, 0.55);
      color: #c084fc;
      box-shadow: 0 0 14px rgba(150, 70, 255, 0.4);
    }
    .icon-rocket {
      background: linear-gradient(135deg, rgba(0, 150, 255, 0.45), rgba(0, 80, 200, 0.25));
      border: 1px solid rgba(0, 190, 255, 0.55);
      color: #38bdf8;
      box-shadow: 0 0 14px rgba(0, 160, 255, 0.4);
    }
    .icon-bar {
      background: linear-gradient(135deg, rgba(0, 210, 255, 0.45), rgba(0, 110, 180, 0.25));
      border: 1px solid rgba(0, 230, 255, 0.55);
      color: #22d3ee;
      box-shadow: 0 0 14px rgba(0, 220, 255, 0.4);
    }
    .icon-users {
      background: linear-gradient(135deg, rgba(90, 100, 255, 0.45), rgba(50, 60, 190, 0.25));
      border: 1px solid rgba(120, 140, 255, 0.55);
      color: #818cf8;
      box-shadow: 0 0 14px rgba(100, 120, 255, 0.4);
    }
    .chip-text {
      display: flex;
      flex-direction: column;
    }
    .chip-text strong {
      font: 700 12px Manrope, sans-serif;
      color: #ffffff;
      margin-bottom: 1px;
    }
    .chip-text small {
      font-size: 9.5px;
      color: #9bb7e3;
      line-height: 1.25;
    }

    /* Handwritten Signature Quote in Left Column */
    .hero-quote-signature {
      display: inline-flex;
      flex-direction: column;
      align-items: flex-start;
      margin-top: 18px;
      font-family: 'Caveat', cursive;
      font-size: 22px;
      line-height: 1.15;
      color: #bae6fd;
      text-shadow: 0 0 14px rgba(0, 190, 255, 0.7);
      pointer-events: none;
      user-select: none;
      transition: font-size 0.25s ease, margin 0.25s ease;
    }
    .hero-quote-signature .quote-underline {
      margin-top: -3px;
      filter: drop-shadow(0 0 8px #00d2ff);
    }

    /* Bottom Glass Running Marquee Bar in Hero Section */
    .hero-workflow-container {
      position: relative;
      z-index: 5;
      width: 100%;
      max-width: 1280px;
      margin: 10px auto 0;
      padding: 0 max(24px, env(safe-area-inset-right, 0px)) 0 max(24px, env(safe-area-inset-left, 0px));
      box-sizing: border-box;
      transition: max-width 0.25s ease;
    }
    .hero-marquee-bar {
      position: relative;
      background: rgba(5, 18, 56, 0.78);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(0, 170, 255, 0.32);
      border-radius: 16px;
      padding: 7px 0;
      overflow: hidden;
      box-shadow: 0 12px 30px rgba(1, 6, 24, 0.7);
      user-select: none;
    }
    .marquee-edge {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 40px;
      z-index: 3;
      pointer-events: none;
    }
    .marquee-edge.edge-left {
      left: 0;
      background: linear-gradient(90deg, rgba(4, 15, 48, 0.95), transparent);
    }
    .marquee-edge.edge-right {
      right: 0;
      background: linear-gradient(270deg, rgba(4, 15, 48, 0.95), transparent);
    }
    .hero-marquee-track {
      display: flex;
      width: max-content;
      animation: heroMarqueeScroll 30s linear infinite;
      will-change: transform;
    }
    .hero-marquee-bar:hover .hero-marquee-track {
      animation-play-state: paused;
    }
    .hero-marquee-set {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    .marquee-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 16px;
      flex-shrink: 0;
      transition: transform 0.22s ease;
    }
    .marquee-item:hover {
      transform: translateY(-2px);
    }
    .wf-icon {
      width: 32px;
      height: 32px;
      border-radius: 10px;
      background: rgba(0, 110, 255, 0.2);
      border: 1px solid rgba(0, 180, 255, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #00d2ff;
      flex-shrink: 0;
      box-shadow: 0 0 12px rgba(0, 140, 255, 0.3);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }
    .wf-symbol {
      font-size: 15px;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .marquee-item:hover .wf-icon {
      transform: scale(1.08);
      box-shadow: 0 0 16px rgba(0, 210, 255, 0.6);
    }
    .wf-icon.icon-bulb {
      color: #facc15;
      background: rgba(234, 179, 8, 0.18);
      border-color: rgba(250, 204, 21, 0.45);
      box-shadow: 0 0 14px rgba(234, 179, 8, 0.3);
    }
    .wf-icon.icon-dev {
      color: #38bdf8;
      background: rgba(14, 165, 233, 0.18);
      border-color: rgba(56, 189, 248, 0.45);
      box-shadow: 0 0 14px rgba(14, 165, 233, 0.3);
    }
    .wf-icon.icon-cloud {
      color: #a855f7;
      background: rgba(168, 85, 247, 0.18);
      border-color: rgba(192, 132, 252, 0.45);
      box-shadow: 0 0 14px rgba(168, 85, 247, 0.3);
    }
    .wf-icon.icon-gear {
      color: #34d399;
      background: rgba(16, 185, 129, 0.18);
      border-color: rgba(52, 211, 153, 0.45);
      box-shadow: 0 0 14px rgba(16, 185, 129, 0.3);
    }
    .wf-icon.icon-grow {
      color: #fb923c;
      background: rgba(249, 115, 22, 0.18);
      border-color: rgba(251, 146, 60, 0.45);
      box-shadow: 0 0 14px rgba(249, 115, 22, 0.3);
    }
    .wf-icon.icon-rocket {
      color: #ec4899;
      background: rgba(236, 72, 153, 0.18);
      border-color: rgba(244, 114, 182, 0.45);
      box-shadow: 0 0 14px rgba(236, 72, 153, 0.3);
    }
    .wf-icon.icon-sparkle {
      color: #00e5ff;
      background: rgba(0, 229, 255, 0.18);
      border-color: rgba(0, 229, 255, 0.45);
      box-shadow: 0 0 14px rgba(0, 229, 255, 0.3);
    }
    .wf-icon.icon-exp {
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.18);
      border-color: rgba(56, 189, 248, 0.45);
      box-shadow: 0 0 14px rgba(56, 189, 248, 0.3);
    }
    .wf-content,
    .wf-text {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
    }
    .wf-title {
      display: block;
      font: 700 12px/1.2 Manrope, sans-serif;
      color: #ffffff;
      white-space: nowrap;
    }
    .wf-sub {
      display: block;
      font-size: 9.5px;
      line-height: 1.2;
      color: #94a9cc;
      white-space: nowrap;
      margin-top: 2px;
    }
    .wf-sep {
      width: 1px;
      height: 22px;
      background: rgba(255, 255, 255, 0.12);
      margin-left: 14px;
      flex-shrink: 0;
    }
    @keyframes heroMarqueeScroll {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }
    @media (min-width: 1440px) {
      .hero-interactive-stage {
        max-width: 1400px;
        gap: 36px;
        padding: 0 32px;
      }
      .hero-workflow-container {
        max-width: 1400px;
        padding: 0 32px;
      }
    }
    @media (min-width: 1680px) {
      .hero-interactive-stage {
        max-width: 1620px;
        gap: 44px;
        padding: 0 40px;
      }
      .hero-workflow-container {
        max-width: 1620px;
        padding: 0 40px;
      }
      .hero-headline {
        font-size: clamp(46px, 3vw, 58px);
      }
    }
    @media (min-width: 1920px) {
      .hero-interactive-stage {
        max-width: 1840px;
        gap: 56px;
        padding: 0 48px;
      }
      .hero-workflow-container {
        max-width: 1840px;
        padding: 0 48px;
        margin-top: 18px;
      }
      .hero-headline {
        font-size: clamp(52px, 3.2vw, 68px);
        margin-bottom: 20px;
      }
      .hero-subtext {
        font-size: 17px;
        max-width: 580px;
        margin-bottom: 28px;
      }
      .hero-quote-signature {
        font-size: 26px;
        margin-top: 22px;
      }
      .hero-pill-badge {
        font-size: 13px;
        padding: 6px 16px;
        margin-bottom: 16px;
      }
      .btn-hero-gradient, .btn-hero-glass {
        padding: 13px 30px;
        font-size: 15px;
      }
      .hero-visual-col {
        height: 560px;
      }
      .globe-system-wrap {
        width: 350px;
        height: 350px;
      }
      .hologram-globe {
        width: 300px;
        height: 300px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 160px;
        height: 160px;
      }
      .ring-1 { width: 480px; height: 260px; }
      .ring-2 { width: 500px; height: 240px; }
      .ring-3 { width: 380px; height: 380px; }
      .orbit-glow-behind { width: 400px; height: 400px; }
      .glass-chip {
        min-width: 200px;
        padding: 13px 19px;
        gap: 13px;
        border-radius: 17px;
      }
      .glass-chip strong {
        font-size: 15px;
      }
      .glass-chip small {
        font-size: 12px;
      }
      .chip-icon {
        width: 44px;
        height: 44px;
      }
      .chip-icon svg {
        width: 23px;
        height: 23px;
      }
      .chip-ai { top: 25px; left: 2%; }
      .chip-innovation { top: 35px; right: 2%; }
      .chip-strategy { bottom: 45px; left: 2%; }
      .chip-support { bottom: 55px; right: 2%; }
      .orbit-node {
        width: 40px;
        height: 40px;
      }
      .orbit-node svg {
        width: 20px;
        height: 20px;
      }
      .hero-marquee-bar {
        padding: 11px 0;
        border-radius: 22px;
      }
      .marquee-item {
        padding: 0 22px;
        gap: 13px;
      }
      .wf-icon {
        width: 40px;
        height: 40px;
      }
      .wf-title {
        font-size: 15px;
      }
      .wf-sub {
        font-size: 12px;
      }
    }

    @media (min-width: 2400px) {
      .hero-interactive-stage {
        width: 92%;
        max-width: 2360px;
        gap: 72px;
        padding: 0 60px;
      }
      .hero-workflow-container {
        width: 92%;
        max-width: 2360px;
        padding: 0 60px;
        margin-top: 22px;
      }
      .hero-headline {
        font-size: clamp(60px, 2.7vw, 82px);
        margin-bottom: 24px;
      }
      .hero-subtext {
        font-size: 20px;
        max-width: 700px;
        line-height: 1.7;
        margin-bottom: 32px;
      }
      .hero-quote-signature {
        font-size: 30px;
        margin-top: 26px;
      }
      .hero-pill-badge {
        font-size: 14.5px;
        padding: 8px 20px;
        margin-bottom: 18px;
      }
      .btn-hero-gradient, .btn-hero-glass {
        padding: 15px 34px;
        font-size: 16.5px;
        border-radius: 32px;
      }
      .hero-visual-col {
        height: 640px;
      }
      .globe-system-wrap {
        width: 410px;
        height: 410px;
      }
      .hologram-globe {
        width: 360px;
        height: 360px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 190px;
        height: 190px;
      }
      .ring-1 { width: 560px; height: 300px; }
      .ring-2 { width: 580px; height: 280px; }
      .ring-3 { width: 450px; height: 450px; }
      .orbit-glow-behind { width: 470px; height: 470px; }
      .glass-chip {
        min-width: 230px;
        padding: 15px 23px;
        gap: 15px;
        border-radius: 19px;
      }
      .glass-chip strong {
        font-size: 16.5px;
      }
      .glass-chip small {
        font-size: 13.5px;
      }
      .chip-icon {
        width: 50px;
        height: 50px;
      }
      .chip-icon svg {
        width: 26px;
        height: 26px;
      }
      .chip-ai { top: 30px; left: 1.5%; }
      .chip-innovation { top: 40px; right: 1.5%; }
      .chip-strategy { bottom: 50px; left: 1.5%; }
      .chip-support { bottom: 65px; right: 1.5%; }
      .orbit-node {
        width: 46px;
        height: 46px;
      }
      .orbit-node svg {
        width: 23px;
        height: 23px;
      }
      .hero-marquee-bar {
        padding: 13px 0;
        border-radius: 24px;
      }
      .marquee-item {
        padding: 0 26px;
        gap: 15px;
      }
      .wf-icon {
        width: 46px;
        height: 46px;
      }
      .wf-symbol {
        font-size: 22px;
      }
      .wf-title {
        font-size: 16.5px;
      }
      .wf-sub {
        font-size: 13.5px;
      }
    }

    @media (min-width: 2800px) {
      .hero-interactive-stage {
        width: 90%;
        max-width: 2640px;
        gap: 84px;
        padding: 0 72px;
      }
      .hero-workflow-container {
        width: 90%;
        max-width: 2640px;
        padding: 0 72px;
        margin-top: 26px;
      }
      .hero-headline {
        font-size: clamp(66px, 2.6vw, 92px);
        margin-bottom: 28px;
      }
      .hero-subtext {
        font-size: 22px;
        max-width: 780px;
        line-height: 1.75;
        margin-bottom: 36px;
      }
      .hero-quote-signature {
        font-size: 34px;
        margin-top: 30px;
      }
      .hero-pill-badge {
        font-size: 16px;
        padding: 9px 24px;
        margin-bottom: 22px;
      }
      .btn-hero-gradient, .btn-hero-glass {
        padding: 17px 38px;
        font-size: 18px;
        border-radius: 36px;
      }
      .hero-visual-col {
        height: 700px;
      }
      .globe-system-wrap {
        width: 450px;
        height: 450px;
      }
      .hologram-globe {
        width: 400px;
        height: 400px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 210px;
        height: 210px;
      }
      .ring-1 { width: 620px; height: 340px; }
      .ring-2 { width: 640px; height: 320px; }
      .ring-3 { width: 500px; height: 500px; }
      .orbit-glow-behind { width: 520px; height: 520px; }
      .glass-chip {
        min-width: 250px;
        padding: 17px 26px;
        gap: 16px;
        border-radius: 22px;
      }
      .glass-chip strong {
        font-size: 18px;
      }
      .glass-chip small {
        font-size: 14.5px;
      }
      .chip-icon {
        width: 54px;
        height: 54px;
      }
      .chip-icon svg {
        width: 28px;
        height: 28px;
      }
      .chip-ai { top: 35px; left: 1%; }
      .chip-innovation { top: 45px; right: 1%; }
      .chip-strategy { bottom: 55px; left: 1%; }
      .chip-support { bottom: 70px; right: 1%; }
      .orbit-node {
        width: 50px;
        height: 50px;
      }
      .orbit-node svg {
        width: 25px;
        height: 25px;
      }
      .hero-marquee-bar {
        padding: 15px 0;
        border-radius: 26px;
      }
      .marquee-item {
        padding: 0 30px;
        gap: 16px;
      }
      .wf-icon {
        width: 50px;
        height: 50px;
      }
      .wf-symbol {
        font-size: 24px;
      }
      .wf-title {
        font-size: 18px;
      }
      .wf-sub {
        font-size: 14.5px;
      }
    }

    @media (max-width: 992px) {
      .hero-interactive-stage {
        grid-template-columns: 1fr;
        text-align: center;
        gap: 24px;
      }
      .hero-text-col {
        align-items: center;
      }
      .hero-subtext {
        margin: 0 auto 30px;
      }
      .hero-cta-btns {
        justify-content: center;
      }
      .hero-visual-col {
        height: 480px;
        margin-top: 10px;
      }
      .chip-ai { top: 15px; left: 2%; }
      .chip-innovation { top: 25px; right: 2%; }
      .chip-strategy { bottom: 45px; left: 2%; }
      .chip-support { bottom: 55px; right: 2%; }
      .hero-quote-signature { align-self: center; align-items: center; margin-top: 16px; font-size: 21px; }
    }
    @media (max-width: 768px) {
      .hero-land-glow {
        padding: 24px 0 20px;
        min-height: auto;
      }
      .hero-headline {
        font-size: clamp(28px, 6.5vw, 38px);
        line-height: 1.15;
      }
      .hero-subtext {
        font-size: 14px;
        padding: 0 12px;
      }
      .hero-cta-btns {
        flex-wrap: wrap;
        gap: 10px;
        justify-content: center;
      }
      .hero-visual-col {
        height: 380px;
        transform: none !important;
      }
      .globe-system-wrap {
        width: 240px;
        height: 240px;
      }
      .hologram-globe {
        width: 210px;
        height: 210px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 110px;
        height: 110px;
      }
      .ring-1 { width: 320px; height: 180px; }
      .ring-2 { width: 330px; height: 160px; }
      .ring-3 { width: 250px; height: 250px; }
      .orbit-glow-behind { width: 260px; height: 260px; }
      .glass-chip {
        min-width: 145px;
        padding: 8px 12px;
        gap: 8px;
        border-radius: 12px;
      }
      .glass-chip strong {
        font-size: 12px;
      }
      .glass-chip small {
        display: none;
      }
      .chip-icon {
        width: 32px;
        height: 32px;
      }
      .chip-icon svg {
        width: 16px;
        height: 16px;
      }
      .chip-ai { top: 10px; left: 0; }
      .chip-innovation { top: 15px; right: 0; }
      .chip-strategy { bottom: 35px; left: 0; }
      .chip-support { bottom: 45px; right: 0; }
      .hero-quote-signature {
        font-size: 18px;
        align-self: center;
        align-items: center;
        margin-top: 14px;
      }
      .orbit-node {
        width: 30px;
        height: 30px;
      }
      .orbit-node svg {
        width: 14px;
        height: 14px;
      }
      .node-1 { top: 5px; left: 40px; }
      .node-2 { top: 20px; right: 25px; }
      .node-3 { bottom: 25px; left: 35px; }
      .node-4 { bottom: 25px; right: 35px; }
      .hero-marquee-bar {
        padding: 8px 0;
        border-radius: 16px;
      }
      .marquee-item {
        padding: 0 12px;
        gap: 8px;
      }
      .wf-icon {
        width: 30px;
        height: 30px;
      }
      .wf-symbol {
        font-size: 15px;
      }
      .wf-title {
        font-size: 12.5px;
      }
      .wf-sub {
        font-size: 10px;
      }
      .wf-sep {
        margin-left: 12px;
        height: 20px;
      }
    }
    @media (max-width: 480px) {
      .hero-interactive-stage {
        padding: 0 14px;
      }
      .hero-workflow-container {
        padding: 0 12px;
      }
      .hero-headline {
        font-size: clamp(24px, 7.5vw, 30px);
        margin: 0 0 10px;
      }
      .hero-subtext {
        font-size: 13.5px;
        padding: 0 8px;
        margin: 0 auto 16px;
      }
      .hero-cta-btns {
        flex-direction: column;
        width: 100%;
        max-width: 290px;
        margin: 0 auto;
        gap: 10px;
      }
      .btn-hero-gradient, .btn-hero-glass {
        width: 100%;
        justify-content: center;
        padding: 10px 16px;
        font-size: 13px;
        min-height: 44px;
      }
      .hero-visual-col {
        height: 330px;
        margin-top: 6px;
      }
      .globe-system-wrap {
        width: 190px;
        height: 190px;
      }
      .hologram-globe {
        width: 170px;
        height: 170px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 90px;
        height: 90px;
      }
      .ring-1 { width: 260px; height: 150px; }
      .ring-2 { width: 270px; height: 130px; }
      .ring-3 { width: 200px; height: 200px; }
      .orbit-glow-behind { width: 220px; height: 220px; }
      .glass-chip {
        min-width: 120px;
        padding: 6px 9px;
        border-radius: 12px;
      }
      .glass-chip strong {
        font-size: 11px;
      }
      .chip-icon {
        width: 28px;
        height: 28px;
      }
      .chip-icon svg {
        width: 14px;
        height: 14px;
      }
      .script-badge-quote {
        display: none;
      }
    }
    @media (max-width: 360px) {
      .hero-headline {
        font-size: 23px;
      }
      .hero-visual-col {
        height: 290px;
      }
      .globe-system-wrap {
        width: 160px;
        height: 160px;
      }
      .hologram-globe {
        width: 140px;
        height: 140px;
      }
      .globe-core-mark, .mark-img-4b {
        width: 75px;
        height: 75px;
      }
      .ring-1 { width: 220px; height: 120px; }
      .ring-2 { width: 230px; height: 110px; }
      .ring-3 { width: 170px; height: 170px; }
      .orbit-glow-behind { width: 170px; height: 170px; }
      .glass-chip {
        min-width: 105px;
        padding: 5px 7px;
      }
      .glass-chip strong {
        font-size: 10px;
      }
      .orbit-node {
        width: 26px;
        height: 26px;
      }
    }

    /* Remaining Section Styles */
    .landing-section,
    .landing-services-wrap,
    .landing-blog-wrap {
      scroll-margin-top: 76px;
    }
    .landing-section {
      padding: 85px 0;
    }
    .light {
      background: #f6f8ff;
    }
    .split {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 70px;
      align-items: center;
      max-width: 930px;
    }
    .split h2,
    .heading h2 {
      font: 800 40px/1.15 Manrope;
      margin: 13px 0;
    }
    .split p,
    .heading p,
    .tiles p {
      font-size: 13px;
      color: #69708a;
      line-height: 1.8;
    }
    .idea-box,
    .person {
      min-height: 260px;
      border-radius: 20px;
      background: #dce5ff;
      display: grid;
      place-content: center;
      text-align: center;
      font: 800 28px/1.25 Manrope;
    }
    .idea-box b {
      color: #3159f5;
    }
    .metrics {
      margin-top: 50px;
      max-width: 930px;
      background: #080f2b;
      color: white;
      padding: 22px 30px;
      border-radius: 15px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
    }
    .metrics b {
      font: 800 23px Manrope;
    }
    .metrics small {
      display: block;
      color: #c5cce6;
      font: 11px 'DM Sans';
      margin-top: 4px;
    }
    .heading {
      text-align: center;
      max-width: 700px;
      margin: 0 auto 42px;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      max-width: 900px;
    }
    .tiles article {
      background: #fff;
      border: 1px solid #e8ebf5;
      border-radius: 16px;
      padding: 26px;
    }
    .tiles i {
      font-style: normal;
      color: #3159f5;
      font-size: 20px;
    }
    .tiles h3 {
      font-size: 17px;
      margin: 18px 0 7px;
    }
    .list {
      display: flex;
      gap: 13px;
      margin: 16px 0;
      color: #69708a;
      font-size: 12px;
    }
    .list b {
      color: #3159f5;
      font-size: 22px;
    }
    .list strong {
      display: block;
      color: #080f2b;
      font-size: 13px;
    }
    .robot {
      height: 290px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #2d57ed, #e6ecff 47%);
      font-size: 34px;
      padding-top: 96px;
      text-align: center;
      letter-spacing: 18px;
    }
    .robot span {
      display: block;
      margin: 28px auto;
      color: #071337;
      background: #a9b9ee;
      width: 100px;
      height: 90px;
      padding: 25px;
      border-radius: 40px;
      letter-spacing: 0;
    }
    .benefits {
      padding: 16px;
      background: #e9edff;
      color: #3159f5;
      font-size: 12px;
      line-height: 2.5;
      border-radius: 12px;
    }
    .person {
      font-size: 150px;
    }
    .blogtiles img {
      width: 100%;
      height: 145px;
      object-fit: cover;
      border-radius: 10px;
      margin-bottom: 13px;
    }
    .blogtiles small,
    .blogtiles a {
      font-size: 11px;
      color: #3159f5;
    }
    .contact p {
      line-height: 2;
      font-size: 13px;
    }
    .form {
      display: grid;
      gap: 12px;
      background: white;
      padding: 25px;
      border-radius: 16px;
    }
    .form input,
    .form textarea {
      border: 0;
      background: #f4f6fc;
      padding: 13px;
      border-radius: 8px;
    }
    .form textarea {
      height: 100px;
    }
    .form button {
      background: #3159f5;
      color: white;
      border: 0;
      padding: 13px;
      border-radius: 8px;
      font-weight: bold;
    }
    @media (max-width: 700px) {
      .split {
        grid-template-columns: 1fr;
        gap: 30px;
      }
      .tiles {
        grid-template-columns: 1fr;
      }
      .metrics {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      .split h2,
      .heading h2 {
        font-size: 31px;
      }
    }

    /* ==========================================================================
       BUILD4BIG HIGH-TECH STORY VIDEO REEL & CINEMATIC PLAYER
       ========================================================================== */
    .story-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(2, 6, 23, 0.92);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      z-index: 99999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      box-sizing: border-box;
      animation: modalFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes modalFadeIn {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }

    /* Floating Close Button at top-right of screen */
    .story-floating-close-btn {
      position: absolute;
      top: 18px;
      right: 24px;
      display: flex;
      align-items: center;
      gap: 7px;
      background: rgba(239, 68, 68, 0.18);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #fca5a5;
      padding: 7px 16px;
      border-radius: 999px;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.8px;
      cursor: pointer;
      z-index: 100000;
      transition: all 0.22s ease;
      box-shadow: 0 4px 20px rgba(239, 68, 68, 0.25);
    }

    .story-floating-close-btn:hover {
      background: #ef4444;
      color: #ffffff;
      border-color: #ef4444;
      transform: scale(1.05);
      box-shadow: 0 6px 25px rgba(239, 68, 68, 0.5);
    }

    .story-floating-close-btn .close-x {
      font-size: 13px;
      font-weight: 900;
    }

    .story-modal-card {
      width: 100%;
      max-width: 520px;
      background: linear-gradient(180deg, #071333 0%, #030a1c 100%);
      border: 1px solid rgba(0, 210, 255, 0.35);
      border-radius: 18px;
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.88), 0 0 40px rgba(0, 210, 255, 0.18);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .story-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 14px;
      background: rgba(10, 22, 50, 0.7);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      position: relative;
      z-index: 2;
    }

    .story-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .story-modal-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(0, 210, 255, 0.12);
      border: 1px solid rgba(0, 210, 255, 0.35);
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.8px;
      color: #00d2ff;
      text-transform: uppercase;
    }

    .live-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #00e5ff;
      box-shadow: 0 0 8px #00e5ff;
      animation: pulseDot 1.6s ease-in-out infinite alternate;
    }

    @keyframes pulseDot {
      from { opacity: 0.4; transform: scale(0.85); }
      to { opacity: 1; transform: scale(1.15); }
    }

    .story-modal-title {
      margin: 0;
      font-size: 12.5px;
      font-weight: 600;
      color: #e2e8f0;
      letter-spacing: -0.2px;
    }

    /* Prominent Close button in header */
    .story-modal-close-prominent {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #e2e8f0;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .story-modal-close-prominent:hover {
      background: rgba(239, 68, 68, 0.85);
      color: #ffffff;
      border-color: #ef4444;
      transform: scale(1.04);
      box-shadow: 0 0 14px rgba(239, 68, 68, 0.4);
    }

    .close-x-mark {
      font-size: 12px;
      font-weight: 900;
    }

    .story-player-viewport {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #020617;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
    }

    .story-native-video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .story-motion-player {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 45%, #0a2360 0%, #030c22 65%, #01040f 100%);
      overflow: hidden;
    }

    /* Live Video Camera HUD Overlay */
    .video-hud-overlay {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 10;
    }

    .video-hud-top {
      position: absolute;
      top: 10px;
      left: 14px;
      right: 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .rec-indicator {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(0, 0, 0, 0.45);
      padding: 3px 8px;
      border-radius: 5px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(4px);
    }

    .rec-red-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444;
    }

    .rec-indicator.is-live .rec-red-dot {
      animation: recDotBlink 1s ease-in-out infinite;
    }

    @keyframes recDotBlink {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.2; transform: scale(0.8); }
    }

    .rec-text {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #ef4444;
    }

    .rec-timecode {
      font-family: 'DM Sans', monospace;
      font-size: 10px;
      font-weight: 700;
      color: #e2e8f0;
      padding-left: 5px;
      border-left: 1px solid rgba(255, 255, 255, 0.15);
    }

    .video-hud-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* Audio Equalizer Waveform */
    .audio-wave-bars {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 14px;
      padding: 2px 5px;
      background: rgba(0, 0, 0, 0.45);
      border-radius: 4px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .wave-bar {
      width: 2.5px;
      border-radius: 1px;
      background: #00d2ff;
      height: 3px;
    }

    .audio-wave-bars.is-playing .wb1 { animation: eqJump 0.6s ease-in-out infinite alternate; }
    .audio-wave-bars.is-playing .wb2 { animation: eqJump 0.4s ease-in-out infinite alternate 0.1s; }
    .audio-wave-bars.is-playing .wb3 { animation: eqJump 0.8s ease-in-out infinite alternate 0.2s; }
    .audio-wave-bars.is-playing .wb4 { animation: eqJump 0.5s ease-in-out infinite alternate 0.15s; }
    .audio-wave-bars.is-playing .wb5 { animation: eqJump 0.7s ease-in-out infinite alternate 0.05s; }
    .audio-wave-bars.is-playing .wb6 { animation: eqJump 0.45s ease-in-out infinite alternate 0.25s; }

    @keyframes eqJump {
      from { height: 3px; background: #00d2ff; }
      to { height: 12px; background: #38bdf8; }
    }

    .video-spec-pill {
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 0.5px;
      color: #94a3b8;
      background: rgba(0, 0, 0, 0.45);
      padding: 3px 8px;
      border-radius: 5px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    /* Scanlines effect */
    .video-scanlines {
      position: absolute;
      inset: 0;
      background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%);
      background-size: 100% 4px;
      opacity: 0.16;
      pointer-events: none;
    }

    /* Video laser light sweep across the frame */
    .video-laser-sweep {
      position: absolute;
      top: 0;
      left: -50%;
      width: 40%;
      height: 100%;
      background: linear-gradient(90deg, transparent 0%, rgba(0, 229, 255, 0.08) 50%, transparent 100%);
      transform: skewX(-20deg);
      animation: laserSweep 5s ease-in-out infinite;
      pointer-events: none;
    }

    @keyframes laserSweep {
      0% { left: -50%; }
      50%, 100% { left: 140%; }
    }

    /* Center Big Play overlay indicator */
    .center-play-overlay {
      position: absolute;
      inset: 0;
      background: rgba(2, 6, 23, 0.55);
      backdrop-filter: blur(4px);
      z-index: 15;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      animation: fadeIn 0.2s ease;
    }

    .center-play-disc {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: linear-gradient(135deg, #00d2ff, #3159f5);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 30px rgba(0, 210, 255, 0.65);
      animation: pulsePlay 1.8s ease-in-out infinite alternate;
    }

    @keyframes pulsePlay {
      from { transform: scale(0.95); box-shadow: 0 0 20px rgba(0, 210, 255, 0.5); }
      to { transform: scale(1.06); box-shadow: 0 0 38px rgba(0, 210, 255, 0.85); }
    }

    .center-play-triangle {
      color: #ffffff;
      font-size: 20px;
      margin-left: 3px;
    }

    .center-play-caption {
      font-size: 12px;
      font-weight: 700;
      color: #e2e8f0;
      letter-spacing: 0.3px;
    }

    /* Dynamic running motion scene with camera movement */
    .motion-scene {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 18px 24px;
      box-sizing: border-box;
      position: relative;
      animation: sceneCutIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .motion-scene.scene-active {
      animation: sceneCutIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards, kenBurnsZoom 6s ease-out infinite alternate;
    }

    @keyframes sceneCutIn {
      from { opacity: 0; transform: scale(1.04); filter: blur(3px); }
      to { opacity: 1; transform: scale(1); filter: blur(0); }
    }

    @keyframes kenBurnsZoom {
      0% { transform: scale(1) translateY(0); }
      100% { transform: scale(1.03) translateY(-3px); }
    }

    .scene-ambient-glow {
      position: absolute;
      width: 420px;
      height: 240px;
      background: radial-gradient(circle, rgba(0, 210, 255, 0.2) 0%, rgba(49, 89, 245, 0.08) 50%, transparent 80%);
      pointer-events: none;
      filter: blur(35px);
      z-index: 0;
    }

    .scene-energy-vortex {
      position: absolute;
      width: 260px;
      height: 260px;
      border-radius: 50%;
      border: 1px dashed rgba(0, 210, 255, 0.22);
      animation: vortexSpin 24s linear infinite;
      pointer-events: none;
    }

    @keyframes vortexSpin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .scene-logo-hero {
      position: relative;
      margin-bottom: 10px;
      z-index: 1;
    }

    .scene-brand-img {
      height: 54px;
      width: auto;
      object-fit: contain;
      filter: drop-shadow(0 0 20px rgba(0, 210, 255, 0.55));
      animation: brandLevitate 3.2s ease-in-out infinite alternate;
    }

    @keyframes brandLevitate {
      from { transform: translateY(0); }
      to { transform: translateY(-5px); }
    }

    .logo-energy-halo {
      position: absolute;
      inset: -10px;
      border-radius: 50%;
      border: 1.5px solid rgba(0, 210, 255, 0.35);
      box-shadow: 0 0 16px rgba(0, 210, 255, 0.25);
      animation: haloPulse 3s ease-in-out infinite alternate;
    }

    @keyframes haloPulse {
      from { transform: scale(0.94); opacity: 0.5; }
      to { transform: scale(1.06); opacity: 0.9; }
    }

    .logo-orbit-dots {
      position: absolute;
      inset: -18px;
      border-radius: 50%;
      animation: vortexSpin 10s linear infinite;
    }

    .orbit-dot {
      position: absolute;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #00e5ff;
      box-shadow: 0 0 8px #00e5ff;
    }

    .od1 { top: 0; left: 50%; }
    .od2 { bottom: 10%; right: 10%; }
    .od3 { bottom: 10%; left: 10%; }

    .scene-pill, .scene-badge-pill {
      display: inline-block;
      font-size: 9.5px;
      font-weight: 800;
      letter-spacing: 1.4px;
      color: #00d2ff;
      background: rgba(0, 210, 255, 0.12);
      border: 1px solid rgba(0, 210, 255, 0.35);
      padding: 3px 11px;
      border-radius: 999px;
      text-transform: uppercase;
      margin-bottom: 8px;
      z-index: 1;
    }

    .scene-headline {
      font-family: 'Manrope', sans-serif;
      font-size: clamp(14.5px, 2vw, 19px);
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 4px 0;
      line-height: 1.25;
      z-index: 1;
      text-shadow: 0 3px 16px rgba(0, 0, 0, 0.6);
    }

    .scene-accent {
      background: linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .scene-gradient {
      background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .scene-sub {
      font-size: clamp(10px, 1.1vw, 11.5px);
      line-height: 1.4;
      color: #94a3b8;
      max-width: 440px;
      margin: 0 auto;
      z-index: 1;
    }

    .scene-tech-ticker {
      display: flex;
      gap: 6px;
      justify-content: center;
      margin-top: 8px;
      z-index: 1;
      flex-wrap: wrap;
    }

    .ticker-tag {
      font-size: 9px;
      font-weight: 700;
      color: #cbd5e1;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 2px 8px;
      border-radius: 999px;
      animation: tagBob 3s ease-in-out infinite alternate;
    }

    @keyframes tagBob {
      from { transform: translateY(0); }
      to { transform: translateY(-3px); }
    }

    .scene-cards-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
      margin-top: 8px;
      max-width: 470px;
      width: 100%;
      z-index: 1;
    }

    .scene-feature-chip {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(0, 210, 255, 0.22);
      border-radius: 10px;
      padding: 6px 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      position: relative;
      overflow: hidden;
      transition: transform 0.2s ease;
    }

    .chip-beam-highlight {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, #00d2ff, transparent);
      animation: beamSweep 3s ease-in-out infinite;
    }

    @keyframes beamSweep {
      0%, 100% { opacity: 0.3; transform: translateX(-100%); }
      50% { opacity: 1; transform: translateX(100%); }
    }

    .chip-emoji {
      font-size: 15px;
      margin-bottom: 1px;
    }

    .scene-feature-chip strong {
      font-size: 10px;
      font-weight: 700;
      color: #ffffff;
    }

    .scene-feature-chip small {
      font-size: 8.5px;
      color: #94a3b8;
      line-height: 1.25;
      text-align: center;
    }

    .chip-tag-live {
      margin-top: 2px;
      font-size: 8px;
      font-weight: 800;
      color: #00e5ff;
      background: rgba(0, 229, 255, 0.12);
      padding: 1.5px 5px;
      border-radius: 4px;
    }

    /* Scene 3 AI Robot */
    .scene-ai-robot-wrap {
      position: relative;
      margin: 4px 0 6px 0;
      z-index: 1;
    }

    .scene-robot-svg {
      width: 52px;
      height: 40px;
      filter: drop-shadow(0 0 16px rgba(0, 229, 255, 0.65));
      animation: robotFloat 2.6s ease-in-out infinite alternate;
    }

    @keyframes robotFloat {
      from { transform: translateY(0); }
      to { transform: translateY(-5px); }
    }

    .robot-visor-line {
      animation: visorLaser 1.5s ease-in-out infinite alternate;
    }

    @keyframes visorLaser {
      0% { stroke: #00e5ff; stroke-width: 2; opacity: 0.6; }
      100% { stroke: #38bdf8; stroke-width: 3; opacity: 1; }
    }

    .robot-pulse-aura {
      position: absolute;
      inset: -16px;
      background: radial-gradient(circle, rgba(0, 229, 255, 0.25) 0%, transparent 70%);
      border-radius: 50%;
      animation: auraPulse 2s ease-in-out infinite alternate;
    }

    @keyframes auraPulse {
      from { transform: scale(0.85); opacity: 0.3; }
      to { transform: scale(1.15); opacity: 0.8; }
    }

    .ai-live-prompt-badge {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: rgba(0, 210, 255, 0.1);
      border: 1px solid rgba(0, 210, 255, 0.3);
      padding: 5px 12px;
      border-radius: 8px;
      font-size: 11px;
      color: #e2e8f0;
      max-width: 440px;
      line-height: 1.35;
      z-index: 1;
    }

    .ai-typing-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #00e5ff;
      animation: typingPulse 0.9s infinite alternate;
    }

    @keyframes typingPulse {
      from { opacity: 0.2; transform: scale(0.8); }
      to { opacity: 1; transform: scale(1.2); }
    }

    /* Scene 4 Values */
    .scene-values-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 10px;
      max-width: 580px;
      width: 100%;
      z-index: 1;
    }

    .val-pod {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 10px 8px;
      text-align: center;
      transition: all 0.2s ease;
    }

    .val-pod:hover {
      border-color: rgba(0, 210, 255, 0.4);
      transform: translateY(-2px);
    }

    .val-num {
      display: inline-block;
      font-size: 10px;
      font-weight: 800;
      color: #00d2ff;
      background: rgba(0, 210, 255, 0.1);
      padding: 2px 6px;
      border-radius: 5px;
      margin-bottom: 3px;
    }

    .val-pod h4 {
      margin: 2px 0;
      font-size: 11.5px;
      font-weight: 700;
      color: #ffffff;
    }

    .val-pod p {
      margin: 0;
      font-size: 10px;
      color: #94a3b8;
      line-height: 1.3;
    }

    /* Scene 5 CTA Actions */
    .scene-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      z-index: 2;
      flex-wrap: wrap;
      justify-content: center;
    }

    .scene-btn-primary {
      background: linear-gradient(135deg, #00d2ff 0%, #3159f5 100%);
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      padding: 8px 18px;
      border-radius: 8px;
      text-decoration: none;
      box-shadow: 0 6px 20px rgba(0, 210, 255, 0.4);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .scene-btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(0, 210, 255, 0.6);
    }

    .scene-btn-replay {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.18);
      color: #e2e8f0;
      font-size: 11.5px;
      font-weight: 700;
      padding: 8px 15px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .scene-btn-replay:hover {
      background: rgba(255, 255, 255, 0.15);
      color: #ffffff;
      border-color: #00d2ff;
    }

    /* Controls bar */
    .story-controls-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      background: #050e24;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      position: relative;
      z-index: 2;
    }

    .ctrl-btn-play {
      background: rgba(0, 210, 255, 0.15);
      border: 1px solid rgba(0, 210, 255, 0.35);
      color: #00d2ff;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9.5px;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }

    .ctrl-btn-play:hover {
      background: #00d2ff;
      color: #040d21;
      transform: scale(1.05);
    }

    .ctrl-time-label {
      font-family: 'DM Sans', monospace, sans-serif;
      font-size: 9.5px;
      font-weight: 600;
      color: #94a3b8;
      white-space: nowrap;
      min-width: 48px;
    }

    .ctrl-scrubber-track {
      flex: 1;
      height: 5px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 999px;
      position: relative;
      cursor: pointer;
    }

    .ctrl-scrubber-fill {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      background: linear-gradient(90deg, #3159f5, #00d2ff);
      border-radius: 999px;
      transition: width 0.2s linear;
    }

    .ctrl-scrubber-thumb {
      position: absolute;
      top: 50%;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 0 10px #00d2ff;
      transform: translate(-50%, -50%);
      transition: left 0.2s linear;
      pointer-events: none;
    }

    .ctrl-scene-pills {
      display: flex;
      gap: 4px;
      flex-shrink: 0;
    }

    .scene-pill-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #94a3b8;
      font-size: 9.5px;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
    }

    .scene-pill-btn:hover {
      color: #ffffff;
      border-color: rgba(0, 210, 255, 0.4);
    }

    .scene-pill-btn.is-active {
      background: rgba(0, 210, 255, 0.18);
      border-color: #00d2ff;
      color: #00d2ff;
      font-weight: 700;
    }

    .story-modal-footer {
      padding: 6px 18px;
      background: rgba(2, 7, 20, 0.85);
      border-top: 1px solid rgba(255, 255, 255, 0.04);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .video-tip {
      font-size: 10px;
      color: #64748b;
      line-height: 1.4;
      text-align: center;
    }

    .video-tip code {
      background: rgba(0, 210, 255, 0.1);
      color: #00d2ff;
      padding: 2px 5px;
      border-radius: 4px;
      font-size: 9.5px;
    }

    @media (max-width: 680px) {
      .story-modal-card {
        border-radius: 14px;
      }
      .story-modal-header {
        padding: 8px 12px;
      }
      .story-modal-title {
        display: none;
      }
      .ctrl-scene-pills {
        display: none;
      }
      .story-floating-close-btn {
        top: 10px;
        right: 14px;
        padding: 4px 10px;
        font-size: 10px;
      }
      .scene-cards-grid, .scene-values-row {
        grid-template-columns: 1fr;
        gap: 6px;
      }
      .scene-feature-chip, .val-pod {
        padding: 6px 8px;
      }
      .motion-scene {
        padding: 12px 12px;
      }
      .scene-brand-img {
        height: 42px;
      }
      .scene-robot-svg {
        width: 52px;
        height: 42px;
      }
      .scene-tech-ticker {
        display: none;
      }
    }
  `,
})
export class LandingComponent implements OnDestroy {
  services = services;
  posts = posts;
  features = heroFeatures;

  // Interactive mouse move parallax state
  heroMouseX = 0;
  heroMouseY = 0;

  // Story Video Modal state
  isStoryModalOpen = signal(false);
  isPlaying = signal(false);
  currentScene = signal(0);
  currentTimeSec = signal(0);
  totalTimeSec = signal(30);
  useNativeVideo = signal(false);
  isBgmMuted = signal(false);

  storyScenes = [
    { title: 'Origin', duration: 6 },
    { title: 'Capabilities', duration: 6 },
    { title: 'AI Automation', duration: 6 },
    { title: 'Values', duration: 6 },
    { title: 'Build Together', duration: 6 },
  ];

  private storyTimer: any = null;

  // Web Audio API Ambient Synthesizer BGM
  private audioCtx: AudioContext | null = null;
  private bgmGain: GainNode | null = null;
  private bgmTimer: any = null;
  private chordIndex = 0;

  @ViewChild('storyVideoEl') storyVideoEl?: ElementRef<HTMLVideoElement>;

  @HostListener('window:keydown.escape')
  onEscapePress(): void {
    if (this.isStoryModalOpen()) {
      this.closeStoryModal();
    }
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const headerEl = document.querySelector('app-header header, app-header, header');
      const headerHeight = headerEl ? (headerEl as HTMLElement).offsetHeight : 64;
      const rect = el.getBoundingClientRect();
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const top = rect.top + currentScrollY;
      window.scrollTo({
        top: Math.max(0, Math.round(top - headerHeight + 5)),
        behavior: 'smooth',
      });
      if (typeof history !== 'undefined' && history.pushState) {
        history.pushState(null, '', '#' + sectionId);
      }
    }
  }

  goToContactFromVideo(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.closeStoryModal();
    setTimeout(() => {
      this.scrollToSection('contact');
    }, 180);
  }

  openStoryModal(): void {
    this.isStoryModalOpen.set(true);
    this.currentTimeSec.set(0);
    this.currentScene.set(0);
    this.isPlaying.set(true);
    this.startStoryTimer();
    this.initBgm();
  }

  closeStoryModal(): void {
    this.isStoryModalOpen.set(false);
    this.stopStoryTimer();
    this.isPlaying.set(false);
    this.stopBgm();
  }

  togglePlayPause(): void {
    if (this.isPlaying()) {
      this.isPlaying.set(false);
      this.stopStoryTimer();
      this.pauseBgm();
    } else {
      this.isPlaying.set(true);
      this.startStoryTimer();
      this.resumeBgm();
    }
  }

  restartStory(): void {
    this.currentTimeSec.set(0);
    this.currentScene.set(0);
    this.isPlaying.set(true);
    this.startStoryTimer();
    this.initBgm();
  }

  goToScene(index: number): void {
    const sceneStartTime = index * 6;
    this.currentScene.set(index);
    this.currentTimeSec.set(sceneStartTime);
  }

  onScrubClick(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const targetSec = Math.floor(ratio * this.totalTimeSec());
    this.currentTimeSec.set(targetSec);
    const sceneIdx = Math.min(this.storyScenes.length - 1, Math.floor(targetSec / 6));
    this.currentScene.set(sceneIdx);
  }

  onNativeVideoError(): void {
    this.useNativeVideo.set(false);
  }

  private startStoryTimer(): void {
    this.stopStoryTimer();
    this.storyTimer = setInterval(() => {
      const current = this.currentTimeSec();
      if (current >= this.totalTimeSec()) {
        this.stopStoryTimer();
        this.isPlaying.set(false);
        this.stopBgm();
        return;
      }
      const nextTime = current + 1;
      this.currentTimeSec.set(nextTime);
      const sceneIdx = Math.min(this.storyScenes.length - 1, Math.floor(nextTime / 6));
      this.currentScene.set(sceneIdx);
    }, 1000);
  }

  private stopStoryTimer(): void {
    if (this.storyTimer) {
      clearInterval(this.storyTimer);
      this.storyTimer = null;
    }
  }

  progressPercent(): number {
    return Math.min(100, Math.round((this.currentTimeSec() / this.totalTimeSec()) * 100));
  }

  formattedCurrentTime(): string {
    const sec = this.currentTimeSec();
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  formattedTotalTime(): string {
    const sec = this.totalTimeSec();
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  /* ==========================================================================
     WEB AUDIO API BGM ENGINE
     ========================================================================== */
  private initBgm(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtxClass();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      if (!this.bgmGain) {
        this.bgmGain = this.audioCtx.createGain();
        this.bgmGain.connect(this.audioCtx.destination);
      }
      const targetVol = this.isBgmMuted() ? 0 : 0.16;
      this.bgmGain.gain.setValueAtTime(0, this.audioCtx.currentTime);
      this.bgmGain.gain.linearRampToValueAtTime(targetVol, this.audioCtx.currentTime + 1.0);
      this.startBgmLoop();
    } catch (err) {
      console.warn('Web Audio BGM initialization notice:', err);
    }
  }

  private startBgmLoop(): void {
    this.stopBgmLoop();
    this.chordIndex = 0;

    // Harmonic progression: C Major 7 -> A Minor 7 -> F Major 7 -> G Add9
    const chordProgression = [
      { bass: 130.81, arps: [261.63, 329.63, 392.00, 493.88, 523.25, 392.00, 329.63, 261.63] },
      { bass: 110.00, arps: [220.00, 261.63, 329.63, 392.00, 440.00, 329.63, 261.63, 220.00] },
      { bass: 87.31,  arps: [174.61, 220.00, 261.63, 329.63, 349.23, 261.63, 220.00, 174.61] },
      { bass: 98.00,  arps: [196.00, 246.94, 293.66, 392.00, 440.00, 293.66, 246.94, 196.00] },
    ];

    let step = 0;
    this.bgmTimer = setInterval(() => {
      if (!this.isPlaying() || this.isBgmMuted() || !this.audioCtx || this.audioCtx.state !== 'running') {
        return;
      }
      try {
        const chord = chordProgression[this.chordIndex];
        const now = this.audioCtx.currentTime;

        // Sub-bass warm drone every 4 beats
        if (step % 4 === 0) {
          const bassOsc = this.audioCtx.createOscillator();
          const bassFilter = this.audioCtx.createBiquadFilter();
          const bassVol = this.audioCtx.createGain();

          bassOsc.type = 'triangle';
          bassOsc.frequency.setValueAtTime(chord.bass, now);
          bassFilter.type = 'lowpass';
          bassFilter.frequency.setValueAtTime(320, now);

          bassVol.gain.setValueAtTime(0.14, now);
          bassVol.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

          bassOsc.connect(bassFilter);
          bassFilter.connect(bassVol);
          bassVol.connect(this.bgmGain!);

          bassOsc.start(now);
          bassOsc.stop(now + 1.1);
        }

        // Ambient melodic synth arpeggio
        const noteFreq = chord.arps[step % chord.arps.length];
        const osc = this.audioCtx.createOscillator();
        const noteGain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(noteFreq, now);

        noteGain.gain.setValueAtTime(0.08, now);
        noteGain.gain.exponentialRampToValueAtTime(0.0006, now + 0.35);

        osc.connect(noteGain);
        noteGain.connect(this.bgmGain!);

        osc.start(now);
        osc.stop(now + 0.35);

        step++;
        if (step >= 8) {
          step = 0;
          this.chordIndex = (this.chordIndex + 1) % chordProgression.length;
        }
      } catch (e) {
        // ignore audio glitches
      }
    }, 280);
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private pauseBgm(): void {
    if (this.bgmGain && this.audioCtx) {
      try {
        this.bgmGain.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + 0.2);
      } catch (e) {
        // ignore
      }
    }
  }

  private resumeBgm(): void {
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    if (this.bgmGain && this.audioCtx) {
      const vol = this.isBgmMuted() ? 0 : 0.16;
      try {
        this.bgmGain.gain.linearRampToValueAtTime(vol, this.audioCtx.currentTime + 0.3);
      } catch (e) {
        // ignore
      }
    }
    if (!this.bgmTimer) {
      this.startBgmLoop();
    }
  }

  toggleBgmMute(): void {
    const next = !this.isBgmMuted();
    this.isBgmMuted.set(next);
    if (this.bgmGain && this.audioCtx) {
      const vol = next ? 0 : 0.16;
      try {
        this.bgmGain.gain.setValueAtTime(vol, this.audioCtx.currentTime);
      } catch (e) {
        // ignore
      }
    }
  }

  private stopBgm(): void {
    this.stopBgmLoop();
    if (this.bgmGain && this.audioCtx) {
      try {
        this.bgmGain.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + 0.3);
      } catch (e) {
        // ignore
      }
    }
  }

  ngOnDestroy(): void {
    this.stopStoryTimer();
    this.stopBgm();
  }

  onHeroMouseMove(e: MouseEvent): void {
    const width = window.innerWidth || 1200;
    const height = window.innerHeight || 800;
    this.heroMouseX = (e.clientX - width / 2) / (width / 2);
    this.heroMouseY = (e.clientY - height / 2) / (height / 2);
  }

  onHeroMouseLeave(): void {
    this.heroMouseX = 0;
    this.heroMouseY = 0;
  }
}
@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `<app-header></app-header><router-outlet></router-outlet><app-footer></app-footer><ng-container *ngIf="chatbotComp() as cb"><ng-container *ngComponentOutlet="cb"></ng-container></ng-container>`,
})
export class AppComponent implements OnInit {
  private router = inject(Router);
  private seo = inject(SeoService);
  private analytics = inject(AnalyticsService);
  chatbotComp = signal<any>(null);

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const loadChat = () => {
        import('./chatbot.component').then((m) => this.chatbotComp.set(m.ChatbotComponent));
      };
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(loadChat, { timeout: 2500 });
      } else {
        setTimeout(loadChat, 1200);
      }
    }
    this.analytics.init();
    this.seo.applyForPath(this.router.url);
    this.analytics.trackPageView(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = e.urlAfterRedirects || e.url;
        this.seo.applyForPath(url);
        this.analytics.trackPageView(url);
      });
    // Static versioned favicons are already served from index.html without cache-busting overhead
  }
}

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'client/uniqconstruction', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/uniqconstruction/index.html', title: 'UNIQ Construction Project Preview', bg: '#0b1320' } },
  { path: 'client/uniqconstruction/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/uniqconstruction/index.html', title: 'UNIQ Construction Project Preview', bg: '#0b1320' } },
  { path: 'client/jk_interior', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/jk_interior/index.html', title: 'JK Interior Studio Preview', bg: '#FAF8F5' } },
  { path: 'client/jk_interior/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/jk_interior/index.html', title: 'JK Interior Studio Preview', bg: '#FAF8F5' } },
  { path: 'client/jk-interior', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/jk_interior/index.html', title: 'JK Interior Studio Preview', bg: '#FAF8F5' } },
  { path: 'client/jk-interior/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/jk_interior/index.html', title: 'JK Interior Studio Preview', bg: '#FAF8F5' } },
  { path: 'client/basic-sample-website', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/basic-sample-website/index.html', title: 'Basic Sample Website Preview', bg: '#ffffff' } },
  { path: 'client/basic-sample-website/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/basic-sample-website/index.html', title: 'Basic Sample Website Preview', bg: '#ffffff' } },
  { path: 'client/professinonal-sample-website', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/professinonal-sample-website/index.html', title: 'Professional Sample Website Preview', bg: '#011425' } },
  { path: 'client/professinonal-sample-website/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/professinonal-sample-website/index.html', title: 'Professional Sample Website Preview', bg: '#011425' } },
  { path: 'client/professional-sample-website', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/professinonal-sample-website/index.html', title: 'Professional Sample Website Preview', bg: '#011425' } },
  { path: 'client/professional-sample-website/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/professinonal-sample-website/index.html', title: 'Professional Sample Website Preview', bg: '#011425' } },
  { path: 'client/bussiness-sample-website', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/bussiness-sample-website/index.html', title: 'Business Sample Website Preview', bg: '#0a0b0e' } },
  { path: 'client/bussiness-sample-website/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/bussiness-sample-website/index.html', title: 'Business Sample Website Preview', bg: '#0a0b0e' } },
  { path: 'client/business-sample-website', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/bussiness-sample-website/index.html', title: 'Business Sample Website Preview', bg: '#0a0b0e' } },
  { path: 'client/business-sample-website/**', loadComponent: () => import('./client-preview.component').then((m) => m.ClientPreviewComponent), data: { src: '/client/bussiness-sample-website/index.html', title: 'Business Sample Website Preview', bg: '#0a0b0e' } },
  { path: 'web-development', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'web-development' } },
  { path: 'mobile-app-development', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'mobile-app-development' } },
  { path: 'software-development', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'software-development' } },
  { path: 'ai-solutions', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'ai-solutions' } },
  { path: 'automation-solutions', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'automation-solutions' } },
  { path: 'website-development-madurai', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'website-development-madurai' } },
  { path: 'website-development-tamil-nadu', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'website-development-tamil-nadu' } },
  { path: 'website-development-india', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'website-development-india' } },
  { path: 'about', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'about' } },
  { path: 'services', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'services' } },
  { path: 'solutions', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'solutions' } },
  { path: 'contact', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoLandingPageComponent), data: { seoSlug: 'contact' } },
  { path: 'careers', redirectTo: 'about' },
  { path: 'blog', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.SeoBlogListComponent) },
  { path: 'blog/:id', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.BlogDetailPageComponent) },
  { path: '**', loadComponent: () => import('./seo/seo-pages.component').then((m) => m.NotFoundComponent) },
];
