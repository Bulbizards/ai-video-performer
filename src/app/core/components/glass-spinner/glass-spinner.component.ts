import { Component, input, computed } from '@angular/core';

@Component({
    selector: 'app-glass-spinner',
    standalone: true,
    template: `
    <div class="spinner-wrapper" [class]="'spinner-' + size()">
      <div class="glass-container glass-container--spinner">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="spinner-ring">
          <svg [attr.viewBox]="'0 0 ' + svgSize() + ' ' + svgSize()">
            <circle
              class="spinner-track"
              [attr.cx]="svgSize() / 2"
              [attr.cy]="svgSize() / 2"
              [attr.r]="radius()"
              fill="none"
              [attr.stroke-width]="strokeWidth()"
            />
            <circle
              class="spinner-arc"
              [attr.cx]="svgSize() / 2"
              [attr.cy]="svgSize() / 2"
              [attr.r]="radius()"
              fill="none"
              [attr.stroke-width]="strokeWidth()"
              [attr.stroke-dasharray]="dashArray()"
              [attr.stroke-dashoffset]="dashOffset()"
              stroke-linecap="round"
            />
          </svg>
        </div>
      </div>
      @if (label()) {
        <span class="spinner-label">{{ label() }}</span>
      }
    </div>
  `,
    styles: [`
    :host { display: inline-flex; }

    .spinner-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
    }

    .glass-container--spinner {
      position: relative;
      border-radius: 50%;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 20px var(--lg-shadow, rgba(0,0,0,0.15));
    }

    .glass-overlay,
    .glass-specular {
      border-radius: 50%;
    }

    .spinner-ring {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: spin 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    }

    .spinner-ring svg {
      display: block;
    }

    .spinner-track {
      stroke: rgba(255, 255, 255, 0.12);
    }

    .spinner-arc {
      stroke: url(#spinnerGrad);
      transition: stroke-dashoffset 0.3s ease;
    }

    /* --- Sizes --- */
    .spinner-sm .glass-container--spinner { width: 2rem; height: 2rem; }
    .spinner-sm .spinner-ring svg { width: 1.4rem; height: 1.4rem; }

    .spinner-md .glass-container--spinner { width: 3rem; height: 3rem; }
    .spinner-md .spinner-ring svg { width: 2rem; height: 2rem; }

    .spinner-lg .glass-container--spinner { width: 4.5rem; height: 4.5rem; }
    .spinner-lg .spinner-ring svg { width: 3rem; height: 3rem; }

    .spinner-xl .glass-container--spinner { width: 6rem; height: 6rem; }
    .spinner-xl .spinner-ring svg { width: 4rem; height: 4rem; }

    /* Label */
    .spinner-label {
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--text-muted, rgba(255,255,255,0.6));
      letter-spacing: 0.02em;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class GlassSpinnerComponent {
    size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
    label = input<string>('');

    svgSize = computed(() => {
        const map = { sm: 28, md: 40, lg: 60, xl: 80 };
        return map[this.size()];
    });

    radius = computed(() => (this.svgSize() - this.strokeWidth() * 2) / 2);
    strokeWidth = computed(() => {
        const map = { sm: 2.5, md: 3, lg: 3.5, xl: 4 };
        return map[this.size()];
    });

    circumference = computed(() => 2 * Math.PI * this.radius());
    dashArray = computed(() => `${this.circumference()}`);
    dashOffset = computed(() => `${this.circumference() * 0.7}`);
}
