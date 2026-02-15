import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glass-divider',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="divider" [ngClass]="['divider-' + variant()]" [class.vertical]="vertical()" [class.with-text]="!!text()">
      @if (text()) {
        <span class="divider-line"></span>
        <span class="divider-text">{{ text() }}</span>
        <span class="divider-line"></span>
      }
    </div>
  `,
  styles: [`
    :host { display: block; width: 100%; }
    .divider {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin: 1rem 0;
      width: 100%;
    }
    .divider:not(.with-text) {
      height: 1px;
      width: 100%;
      background: linear-gradient(90deg,
        transparent,
        rgba(255,255,255,0.12) 20%,
        rgba(255,255,255,0.12) 80%,
        transparent
      );
    }
    .divider.vertical {
      flex-direction: column;
      height: auto;
      width: 1px;
      margin: 0 1rem;
      min-height: 2rem;
    }
    .divider.vertical:not(.with-text) {
      background: linear-gradient(180deg,
        transparent,
        rgba(255,255,255,0.12) 20%,
        rgba(255,255,255,0.12) 80%,
        transparent
      );
    }
    .divider-line {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg,
        transparent,
        rgba(255,255,255,0.15),
        transparent
      );
    }
    .divider-text {
      color: rgba(255,255,255,0.35);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      white-space: nowrap;
    }
    .divider-accent:not(.with-text) {
      background: linear-gradient(90deg,
        transparent,
        rgba(79,172,254,0.2) 20%,
        rgba(0,242,254,0.2) 80%,
        transparent
      );
    }
  `]
})
export class GlassDividerComponent {
  text = input<string>('');
  vertical = input<boolean>(false);
  variant = input<'default' | 'accent'>('default');
}
