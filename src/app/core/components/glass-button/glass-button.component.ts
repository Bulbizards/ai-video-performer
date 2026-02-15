import { Component, input, output } from '@angular/core';


@Component({
  selector: 'app-glass-button',
  standalone: true,
  imports: [],
  template: `
    <div class="glass-container" [class]="containerClass()">
      <div class="glass-filter"></div>
      <div class="glass-overlay" [class.overlay-primary]="variant() === 'primary'" [class.overlay-accent]="variant() === 'accent'"></div>
      <div class="glass-specular"></div>
      <button class="glass-content btn-content" [class]="'btn-' + size()" (click)="onClick()">
        <ng-content></ng-content>
      </button>

      <!-- SVG Filter Definition -->
      <svg style="display: none">
        <filter id="lg-dist-btn" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.01" numOctaves="2" seed="42" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="30" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
    .glass-container {
      border-radius: 9999px;
    }
    .btn-content {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      border: none;
      background: transparent;
      color: #fff;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      text-shadow: 0 0 3px rgba(0, 0, 0, 0.2);
      padding: 0;
      white-space: nowrap;
    }
    .btn-sm { padding: 0.35rem 1rem; font-size: 0.85rem; }
    .btn-md { padding: 0.55rem 1.5rem; font-size: 0.95rem; }
    .btn-lg { padding: 0.75rem 2.25rem; font-size: 1.1rem; }

    .overlay-primary {
      background: linear-gradient(135deg, rgba(79, 172, 254, 0.5), rgba(0, 242, 254, 0.4)) !important;
    }
    .overlay-accent {
      background: linear-gradient(135deg, rgba(240, 147, 251, 0.5), rgba(245, 87, 108, 0.4)) !important;
    }
    .ghost-container {
      box-shadow: none;
      background: transparent;
    }
    .ghost-container .glass-overlay {
      background: transparent;
    }
    .ghost-container:hover .glass-overlay {
      background: var(--lg-bg-color);
    }
  `]
})
export class GlassButtonComponent {
  variant = input<'default' | 'primary' | 'accent' | 'ghost'>('default');
  size = input<'sm' | 'md' | 'lg'>('md');
  action = output<void>();

  containerClass() {
    return this.variant() === 'ghost' ? 'ghost-container' : '';
  }

  onClick() {
    this.action.emit();
  }
}
