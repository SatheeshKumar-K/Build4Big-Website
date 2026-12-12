import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-client-preview',
  imports: [CommonModule],
  template: `
    <div class="client-frame-container" [style.background]="bg()">
      <iframe
        *ngIf="safeSrc() as url"
        [src]="url"
        class="client-iframe"
        [title]="title()"
        allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture"
      ></iframe>
    </div>
  `,
  styles: [`
    .client-frame-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 9999999;
      overflow: hidden;
    }
    .client-iframe {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    }
  `],
})
export class ClientPreviewComponent {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  safeSrc = signal<SafeResourceUrl | null>(null);
  title = signal('Client Project Preview');
  bg = signal('#0b1320');

  constructor() {
    this.route.data.subscribe((d) => {
      this.title.set(d['title'] || 'Client Project Preview');
      this.bg.set(d['bg'] || '#0b1320');
      const rawUrl = d['src'] || '/';
      this.safeSrc.set(this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl));
    });
  }
}
