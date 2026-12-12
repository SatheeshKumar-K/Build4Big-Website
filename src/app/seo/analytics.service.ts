import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    BUILD4BIG_GA_MEASUREMENT_ID?: string;
  }
}

export type ConversionEventName =
  | 'contact_form_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'consultation_request';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private doc = inject(DOCUMENT);
  private initialized = false;
  private listenerAttached = false;

  init(): void {
    if (typeof window === 'undefined' || !this.doc) return;

    if (!this.initialized) {
      this.initialized = true;
      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag !== 'function') {
        window.gtag = (...args: unknown[]) => {
          window.dataLayer?.push(args);
        };
      }

      const measurementId = window.BUILD4BIG_GA_MEASUREMENT_ID?.trim();
      if (measurementId && /^G-[A-Z0-9]+$/i.test(measurementId)) {
        const existing = this.doc.querySelector(`script[src*="${measurementId}"]`);
        if (!existing) {
          const script = this.doc.createElement('script');
          script.async = true;
          script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
          this.doc.head.appendChild(script);
        }
        window.gtag('js', new Date());
        window.gtag('config', measurementId, { send_page_view: false });
      }
    }

    this.attachDelegatedConversionListener();
  }

  trackPageView(pagePath: string, pageTitle?: string): void {
    if (typeof window === 'undefined') return;
    this.init();
    const payload = {
      page_path: pagePath,
      page_title: pageTitle || this.doc?.title || 'Build4Big Technology Solutions',
      page_location: window.location.href,
    };
    window.gtag?.('event', 'page_view', payload);
    window.dataLayer?.push({ event: 'virtual_page_view', ...payload });
  }

  trackEvent(eventName: ConversionEventName, params: Record<string, unknown> = {}): void {
    if (typeof window === 'undefined') return;
    this.init();
    const payload = {
      ...params,
      page_path: window.location.pathname,
    };
    window.gtag?.('event', eventName, payload);
    window.dataLayer?.push({ event: eventName, ...payload });
  }

  private attachDelegatedConversionListener(): void {
    if (this.listenerAttached || typeof document === 'undefined') return;
    this.listenerAttached = true;

    document.addEventListener(
      'click',
      (evt) => {
        const target = evt.target as HTMLElement | null;
        const linkOrBtn = target?.closest('a, button') as HTMLElement | null;
        if (!linkOrBtn) return;

        const href = linkOrBtn.getAttribute('href') || '';
        const text = (linkOrBtn.textContent || '').trim();

        if (href.startsWith('tel:')) {
          this.trackEvent('phone_click', { phone_number: href.replace('tel:', ''), label: text });
        } else if (href.startsWith('mailto:')) {
          this.trackEvent('email_click', { email: href.replace('mailto:', ''), label: text });
        } else if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
          this.trackEvent('whatsapp_click', { destination: href, label: text });
        } else if (
          /consultation|get started|quote|start your|book /i.test(text) &&
          !href.startsWith('#')
        ) {
          this.trackEvent('consultation_request', { label: text, destination: href || 'cta' });
        }
      },
      { passive: true }
    );
  }
}
