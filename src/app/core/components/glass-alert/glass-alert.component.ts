import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glass-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (!dismissed) {
      <div class="glass-container glass-container--alert" [ngClass]="'alert-' + type()">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="alert-content">
          <span class="alert-icon">{{ iconMap[type()] }}</span>
          <div class="alert-text">
            @if (title()) {
              <strong class="alert-title">{{ title() }}</strong>
            }
            <span class="alert-message"><ng-content></ng-content></span>
          </div>
          @if (dismissible()) {
            <button class="alert-close" (click)="dismiss()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          }
        </div>
      </div>
    }
    `,
  styles: [`
    :host { display: block; margin-bottom: 1rem; position: relative; width: 100%; }
    .select-wrapper { position: relative; width: 100% !important; }
    .glass-container--alert {
      border-radius: 1rem;
      cursor: default;
      border-left: 3px solid rgba(255,255,255,0.3);
    }
    .glass-container--alert:hover { transform: none; }
    .alert-info { border-left-color: var(--liquid-1); }
    .alert-success { border-left-color: #10b981; }
    .alert-warning { border-left-color: #f59e0b; }
    .alert-error { border-left-color: #ef4444; }

    .alert-info .glass-overlay { background: rgba(79,172,254,0.12) !important; }
    .alert-success .glass-overlay { background: rgba(16,185,129,0.12) !important; }
    .alert-warning .glass-overlay { background: rgba(245,158,11,0.12) !important; }
    .alert-error .glass-overlay { background: rgba(239,68,68,0.12) !important; }

    .alert-content {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.85rem 1rem;
      width: 100%;
    }
    .alert-icon { font-size: 1.15rem; flex-shrink: 0; display: flex; align-items: center; }
    .alert-text {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;
    }
    .alert-title {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 700;
    }
    .alert-message {
      color: rgba(255,255,255,0.7);
      font-size: 0.85rem;
      line-height: 1.4;
    }
    .alert-close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 1.5rem;
      height: 1.5rem;
      padding: 0;
      border: none;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      cursor: pointer;
      color: rgba(255,255,255,0.5);
      transition: all 0.2s ease;
      flex-shrink: 0;
    }
    .alert-close:hover { background: rgba(255,255,255,0.2); color: #fff; }
    .alert-close svg { width: 0.75rem; height: 0.75rem; }
  `]
})
export class GlassAlertComponent {
  type = input<'info' | 'success' | 'warning' | 'error'>('info');
  title = input<string>('');
  dismissible = input<boolean>(true);
  dismissedEvent = output<void>();

  dismissed = false;
  iconMap: Record<string, string> = {
    info: 'ℹ️',
    success: '✅',
    warning: '⚠️',
    error: '❌'
  };

  dismiss() {
    this.dismissed = true;
    this.dismissedEvent.emit();
  }
}
