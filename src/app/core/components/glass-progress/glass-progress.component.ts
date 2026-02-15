import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-glass-progress',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="progress-wrapper">
      @if (showLabel()) {
        <div class="progress-header">
          <span class="progress-label">{{ label() }}</span>
          <span class="progress-value">{{ value() }}%</span>
        </div>
      }
      <div class="glass-container glass-container--progress">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="track">
          <div class="fill" [ngClass]="'fill-' + variant()"
            [style.width.%]="clampedValue()"
            [class.animated]="animated()">
            <div class="fill-shine"></div>
          </div>
        </div>
      </div>
    </div>
    `,
    styles: [`
    :host { display: block; margin-bottom: 1rem; }
    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.4rem;
    }
    .progress-label {
      color: rgba(255,255,255,0.7);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .progress-value {
      color: rgba(255,255,255,0.5);
      font-size: 0.75rem;
      font-weight: 600;
      font-family: monospace;
    }
    .glass-container--progress {
      height: 0.6rem;
      border-radius: 9999px;
      overflow: hidden;
      cursor: default;
    }
    .glass-container--progress:hover { transform: none; }
    .track {
      position: relative;
      z-index: 3;
      width: 100%;
      height: 100%;
      padding: 0;
    }
    .fill {
      height: 100%;
      border-radius: 9999px;
      transition: width 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      position: relative;
      overflow: hidden;
    }
    .fill-default { background: linear-gradient(90deg, var(--liquid-1), var(--liquid-2)); }
    .fill-primary { background: linear-gradient(90deg, var(--liquid-1), var(--liquid-2)); }
    .fill-accent { background: linear-gradient(90deg, var(--liquid-3), var(--liquid-4)); }
    .fill-success { background: linear-gradient(90deg, #10b981, #34d399); }
    .fill-warning { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
    .fill-danger { background: linear-gradient(90deg, #ef4444, #f87171); }

    .fill-shine {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      transform: translateX(-100%);
    }
    .fill.animated .fill-shine {
      animation: shine 2s ease-in-out infinite;
    }
    @keyframes shine {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  `]
})
export class GlassProgressComponent {
    value = input<number>(0);
    variant = input<'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger'>('primary');
    showLabel = input<boolean>(true);
    label = input<string>('Progress');
    animated = input<boolean>(true);

    clampedValue(): number {
        return Math.max(0, Math.min(100, this.value()));
    }
}
