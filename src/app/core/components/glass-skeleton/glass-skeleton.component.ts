import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-glass-skeleton',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="skeleton" [ngClass]="'skeleton-' + variant()"
      [style.width]="width()"
      [style.height]="computedHeight()">
      <div class="shimmer"></div>
    </div>
    @if (variant() === 'text' && lines() > 1) {
      @for (l of extraLines(); track l) {
        <div class="skeleton skeleton-text"
          [style.width]="l === lines() - 1 ? '60%' : width()"
          [style.height]="computedHeight()">
          <div class="shimmer"></div>
        </div>
      }
    }
    `,
    styles: [`
    :host { display: block; }
    .skeleton {
      position: relative;
      overflow: hidden;
      border-radius: 0.5rem;
      background: rgba(255,255,255,0.08);
      margin-bottom: 0.5rem;
    }
    .skeleton-text { border-radius: 0.35rem; }
    .skeleton-circle { border-radius: 50%; }
    .skeleton-card { border-radius: 1.5rem; min-height: 8rem; }
    .skeleton-button { border-radius: 9999px; }

    .shimmer {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255,255,255,0.08),
        rgba(255,255,255,0.15),
        rgba(255,255,255,0.08),
        transparent
      );
      animation: shimmer 1.8s ease-in-out infinite;
    }
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  `]
})
export class GlassSkeletonComponent {
    variant = input<'text' | 'circle' | 'card' | 'button'>('text');
    width = input<string>('100%');
    height = input<string>('');
    lines = input<number>(1);

    computedHeight(): string {
        if (this.height()) return this.height();
        switch (this.variant()) {
            case 'text': return '0.85rem';
            case 'circle': return this.width();
            case 'card': return '8rem';
            case 'button': return '2.5rem';
            default: return '1rem';
        }
    }

    extraLines(): number[] {
        return Array.from({ length: this.lines() - 1 }, (_, i) => i + 1);
    }
}
