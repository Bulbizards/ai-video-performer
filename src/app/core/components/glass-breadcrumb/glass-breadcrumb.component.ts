import { Component, input } from '@angular/core';

import { RouterLink } from '@angular/router';

export interface BreadcrumbItem {
    label: string;
    link?: string;
    icon?: string;
}

@Component({
    selector: 'app-glass-breadcrumb',
    standalone: true,
    imports: [RouterLink],
    template: `
    <nav class="breadcrumb">
      @for (item of items(); track item; let last = $last) {
        @if (item.link && !last) {
          <a [routerLink]="item.link" class="crumb-link">
            @if (item.icon) {
              <span class="crumb-icon">{{ item.icon }}</span>
            }
            {{ item.label }}
          </a>
        }
        @if (!item.link || last) {
          <span class="crumb-current">
            @if (item.icon) {
              <span class="crumb-icon">{{ item.icon }}</span>
            }
            {{ item.label }}
          </span>
        }
        @if (!last) {
          <svg class="separator" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 6 15 12 9 18"></polyline>
          </svg>
        }
      }
    </nav>
    `,
    styles: [`
    :host { display: block; margin-bottom: 1rem; }
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      flex-wrap: wrap;
    }
    .crumb-link {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      color: rgba(255,255,255,0.5);
      font-size: 0.85rem;
      font-weight: 500;
      text-decoration: none;
      transition: color 0.2s ease;
    }
    .crumb-link:hover { color: var(--liquid-1); }
    .crumb-current {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      color: #fff;
      font-size: 0.85rem;
      font-weight: 600;
    }
    .crumb-icon { font-size: 0.9rem; }
    .separator {
      width: 0.85rem;
      height: 0.85rem;
      color: rgba(255,255,255,0.25);
      flex-shrink: 0;
    }
  `]
})
export class GlassBreadcrumbComponent {
    items = input<BreadcrumbItem[]>([]);
}
