import { Component, input, output, signal } from '@angular/core';

@Component({
    selector: 'app-glass-chip',
    standalone: true,
    template: `
    <div class="chip" [class]="'chip-' + variant()" [class.chip-selected]="selected()" (click)="onChipClick()">
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="chip-content">
        @if (icon()) {
          <span class="chip-icon">{{ icon() }}</span>
        }
        <span class="chip-label"><ng-content></ng-content></span>
        @if (removable()) {
          <button class="chip-remove" (click)="onRemove($event)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        }
      </div>
    </div>
  `,
    styles: [`
    :host { display: inline-flex; }
    .chip {
      position: relative;
      display: inline-flex;
      align-items: center;
      border-radius: 9999px;
      overflow: hidden;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      background: var(--lg-bg-color, rgba(255,255,255,0.08));
      border: 1px solid var(--lg-border-color, rgba(255,255,255,0.12));
      box-shadow: 0 2px 8px var(--lg-shadow, rgba(0,0,0,0.12));
    }
    .chip:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px var(--lg-shadow, rgba(0,0,0,0.2));
      background: rgba(255,255,255,0.12);
    }
    .chip:active { transform: scale(0.96); }

    .chip-selected {
      background: linear-gradient(135deg, rgba(79,172,254,0.25), rgba(0,242,254,0.2)) !important;
      border-color: rgba(79,172,254,0.4) !important;
    }

    .chip-primary .glass-overlay {
      background: linear-gradient(135deg, rgba(79,172,254,0.2), rgba(0,242,254,0.15));
    }
    .chip-accent .glass-overlay {
      background: linear-gradient(135deg, rgba(240,147,251,0.2), rgba(245,87,108,0.15));
    }
    .chip-success .glass-overlay { background: rgba(16,185,129,0.15); }
    .chip-warning .glass-overlay { background: rgba(245,158,11,0.15); }
    .chip-danger .glass-overlay { background: rgba(239,68,68,0.15); }

    .glass-overlay, .glass-specular {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
    }
    .glass-overlay { background: var(--lg-bg-color, rgba(255,255,255,0.06)); }
    .glass-specular {
      background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent 60%);
      opacity: 0.5;
    }

    .chip-content {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.35rem 0.75rem;
    }
    .chip-icon { font-size: 0.85rem; }
    .chip-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: #fff;
      white-space: nowrap;
    }
    .chip-remove {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 1rem;
      height: 1rem;
      padding: 0;
      border: none;
      background: rgba(255,255,255,0.15);
      border-radius: 50%;
      cursor: pointer;
      color: rgba(255,255,255,0.6);
      transition: all 0.2s ease;
    }
    .chip-remove:hover {
      background: rgba(255,255,255,0.3);
      color: #fff;
    }
    .chip-remove svg { width: 0.55rem; height: 0.55rem; }
  `]
})
export class GlassChipComponent {
    variant = input<'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger'>('default');
    icon = input<string>('');
    removable = input<boolean>(false);
    selected = signal(false);

    clicked = output<void>();
    removed = output<void>();

    onChipClick() {
        this.selected.update(v => !v);
        this.clicked.emit();
    }

    onRemove(e: Event) {
        e.stopPropagation();
        this.removed.emit();
    }
}
