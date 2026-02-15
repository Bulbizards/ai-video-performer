import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassToastService } from './glass-toast.service';

@Component({
  selector: 'app-glass-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast) {
        <div class="toast-item"
          [ngClass]="'toast-' + toast.type">
          <div class="glass-container glass-container--toast">
            <div class="glass-overlay"></div>
            <div class="glass-specular"></div>
            <div class="toast-content">
              <span class="toast-icon">{{ iconMap[toast.type] }}</span>
              <span class="toast-message">{{ toast.message }}</span>
              <button class="toast-close" (click)="toastService.dismiss(toast.id)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div class="toast-progress" [style.animation-duration.ms]="toast.duration"></div>
          </div>
        </div>
      }
    </div>
    `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      z-index: 2000;
      display: flex;
      flex-direction: column-reverse;
      gap: 0.5rem;
      max-width: 22rem;
    }
    .toast-item {
      animation: slideIn 0.35s cubic-bezier(0.175,0.885,0.32,1.275);
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(100%) scale(0.8); }
      to { opacity: 1; transform: translateX(0) scale(1); }
    }
    .glass-container--toast {
      border-radius: 0.85rem;
      cursor: default;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .glass-container--toast:hover { transform: none; box-shadow: 0 4px 12px rgba(0,0,0,0.2); }

    .toast-info .glass-overlay { background: rgba(79,172,254,0.15) !important; }
    .toast-success .glass-overlay { background: rgba(16,185,129,0.15) !important; }
    .toast-warning .glass-overlay { background: rgba(245,158,11,0.15) !important; }
    .toast-error .glass-overlay { background: rgba(239,68,68,0.15) !important; }

    .toast-content {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.75rem 1rem;
    }
    .toast-icon { font-size: 1rem; flex-shrink: 0; }
    .toast-message {
      flex: 1;
      color: #fff;
      font-size: 0.85rem;
      font-weight: 500;
      line-height: 1.3;
    }
    .toast-close {
      display: flex; align-items: center; justify-content: center;
      width: 1.25rem; height: 1.25rem; padding: 0;
      border: none; background: rgba(255,255,255,0.1);
      border-radius: 50%; cursor: pointer;
      color: rgba(255,255,255,0.5); transition: all 0.2s;
      flex-shrink: 0;
    }
    .toast-close:hover { background: rgba(255,255,255,0.2); color: #fff; }
    .toast-close svg { width: 0.6rem; height: 0.6rem; }

    .toast-progress {
      position: relative;
      z-index: 3;
      height: 2px;
      background: linear-gradient(90deg, var(--liquid-1), var(--liquid-2));
      animation: shrink linear forwards;
      transform-origin: left;
    }
    @keyframes shrink {
      from { transform: scaleX(1); }
      to { transform: scaleX(0); }
    }
  `]
})
export class GlassToastContainerComponent {
  toastService = inject(GlassToastService);
  iconMap: Record<string, string> = {
    info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌'
  };
}
