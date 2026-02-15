import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-glass-badge',
    standalone: true,
    imports: [CommonModule],
    template: `
    <span class="glass-container glass-container--badge" [ngClass]="'badge-' + variant()">
      <span class="glass-overlay"></span>
      <span class="glass-specular"></span>
      <span class="badge-content">
        <ng-content></ng-content>
        @if (removable()) {
          <button class="remove-btn" (click)="removed.emit(); $event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        }
      </span>
    </span>
    `,
    styles: [`
    :host { display: inline-block; }
    .glass-container--badge {
      display: inline-flex;
      border-radius: 9999px;
      cursor: default;
      font-size: 0.8rem;
      font-weight: 600;
      transition: all 0.25s ease;
    }
    .glass-container--badge:hover { transform: scale(1.05); }
    .badge-content {
      position: relative;
      z-index: 3;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.3rem 0.75rem;
      color: #fff;
      white-space: nowrap;
    }
    .badge-primary .glass-overlay { background: linear-gradient(135deg, rgba(79,172,254,0.5), rgba(0,242,254,0.4)) !important; }
    .badge-accent .glass-overlay { background: linear-gradient(135deg, rgba(240,147,251,0.5), rgba(245,87,108,0.4)) !important; }
    .badge-success .glass-overlay { background: linear-gradient(135deg, rgba(16,185,129,0.5), rgba(52,211,153,0.4)) !important; }
    .badge-warning .glass-overlay { background: linear-gradient(135deg, rgba(245,158,11,0.5), rgba(251,191,36,0.4)) !important; }
    .badge-danger .glass-overlay { background: linear-gradient(135deg, rgba(239,68,68,0.5), rgba(248,113,113,0.4)) !important; }
    .remove-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 0.9rem;
      height: 0.9rem;
      padding: 0;
      border: none;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      color: #fff;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .remove-btn:hover { background: rgba(255,255,255,0.4); }
    .remove-btn svg { width: 0.55rem; height: 0.55rem; }
  `]
})
export class GlassBadgeComponent {
    variant = input<'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger'>('default');
    removable = input<boolean>(false);
    removed = output<void>();
}
