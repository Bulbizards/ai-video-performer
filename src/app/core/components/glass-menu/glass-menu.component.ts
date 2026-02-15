import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface MenuItem {
    label: string;
    icon?: string;
    link?: string;
    children?: MenuItem[];
    badge?: string;
}

@Component({
    selector: 'app-glass-menu',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    template: `
    <nav class="glass-menu">
      <div class="menu-section" *ngFor="let section of sections()">
        <div class="section-title" *ngIf="section.label">{{ section.label }}</div>
        <div class="menu-items">
          <ng-container *ngFor="let item of section.children">
            <a *ngIf="item.link" [routerLink]="item.link" routerLinkActive="menu-active"
               class="menu-item">
              <span class="item-icon" *ngIf="item.icon">{{ item.icon }}</span>
              <span class="item-label">{{ item.label }}</span>
              <span class="item-badge" *ngIf="item.badge">{{ item.badge }}</span>
            </a>
            <div *ngIf="!item.link" class="menu-item menu-item--disabled">
              <span class="item-icon" *ngIf="item.icon">{{ item.icon }}</span>
              <span class="item-label">{{ item.label }}</span>
            </div>
          </ng-container>
        </div>
      </div>
    </nav>
  `,
    styles: [`
    :host { display: block; }
    .glass-menu {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }
    .section-title {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: rgba(255,255,255,0.35);
      margin-bottom: 0.5rem;
      padding-left: 0.75rem;
    }
    .menu-items {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .menu-item {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.6rem 0.75rem;
      border-radius: 0.65rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: rgba(255,255,255,0.65);
      text-decoration: none;
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .menu-item:hover {
      background: rgba(255,255,255,0.08);
      color: #fff;
    }
    .menu-active {
      background: rgba(255,255,255,0.12) !important;
      color: #fff !important;
      box-shadow: 0 2px 8px rgba(0,0,0,0.12);
    }
    .menu-item--disabled {
      opacity: 0.4;
      cursor: default;
    }
    .item-icon { font-size: 1rem; flex-shrink: 0; width: 1.25rem; text-align: center; }
    .item-label { flex: 1; }
    .item-badge {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.1rem 0.4rem;
      border-radius: 9999px;
      background: linear-gradient(135deg, rgba(79,172,254,0.5), rgba(0,242,254,0.4));
      color: #fff;
    }
  `]
})
export class GlassMenuComponent {
    sections = input<MenuItem[]>([]);
}
