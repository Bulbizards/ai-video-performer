import { Component, input, signal } from '@angular/core';


@Component({
  selector: 'app-glass-accordion',
  standalone: true,
  imports: [],
  template: `
    <div class="accordion">
      <div class="glass-container glass-container--accordion" [class.open]="isOpen()">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>

        <!-- Header -->
        <div class="accordion-header" (click)="toggleOpen()">
          <span class="accordion-title">{{ title() }}</span>
          <svg class="accordion-chevron" [class.rotated]="isOpen()" viewBox="0 0 24 24"
               fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>

        <!-- Body -->
        <div class="accordion-body" [class.expanded]="isOpen()">
          <div class="accordion-body-inner">
            <ng-content></ng-content>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; margin-bottom: 0.5rem; }
    .glass-container--accordion {
      border-radius: 1rem;
      cursor: default;
      overflow: hidden;
    }
    .glass-container--accordion:hover { transform: none; }
    .accordion-header {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem 1.25rem;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .accordion-header:hover {
      background: rgba(255,255,255,0.05);
    }
    .accordion-title {
      color: #fff;
      font-size: 0.95rem;
      font-weight: 600;
    }
    .accordion-chevron {
      width: 1.25rem;
      height: 1.25rem;
      color: rgba(255,255,255,0.5);
      transition: transform 0.3s ease;
      flex-shrink: 0;
    }
    .accordion-chevron.rotated { transform: rotate(180deg); }
    .accordion-body {
      position: relative;
      z-index: 3;
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .accordion-body.expanded {
      max-height: 2000px; /* Large enough for most content */
    }
    .accordion-body-inner {
      padding: 0 1.25rem 1rem;
      color: rgba(255,255,255,0.75);
      font-size: 0.9rem;
      line-height: 1.6;
    }
  `]
})
export class GlassAccordionComponent {
  title = input<string>('');
  defaultOpen = input<boolean>(false);

  isOpen = signal(false);

  ngOnInit() {
    this.isOpen.set(this.defaultOpen());
  }

  toggleOpen() {
    this.isOpen.set(!this.isOpen());
  }
}
