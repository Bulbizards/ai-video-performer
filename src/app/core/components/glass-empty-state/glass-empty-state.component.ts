import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlassButtonComponent } from '../glass-button/glass-button.component';

@Component({
    selector: 'app-glass-empty-state',
    standalone: true,
    imports: [CommonModule, GlassButtonComponent],
    template: `
    <div class="glass-container glass-container--card glass-container--flat empty-state">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content empty-content">
        <div class="empty-icon">{{ icon() }}</div>
        <h3 class="empty-title">{{ title() }}</h3>
        @if (description()) {
          <p class="empty-desc">{{ description() }}</p>
        }
        @if (actionLabel()) {
          <div class="empty-action">
            <app-glass-button variant="primary" (click)="action.emit()">
              {{ actionLabel() }}
            </app-glass-button>
          </div>
        }
      </div>
    </div>
  `,
    styles: [`
    :host { display: block; width: 100%; }
    .empty-state {
        text-align: center;
        background: rgba(255, 255, 255, 0.02); /* Very subtle default */
    }
    .empty-content {
        padding: 3rem 1.5rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }
    .empty-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
        filter: drop-shadow(0 4px 12px rgba(255,255,255,0.1));
    }
    .empty-title {
        color: #fff;
        font-size: 1.1rem;
        font-weight: 600;
        margin: 0 0 0.5rem;
    }
    .empty-desc {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
        margin: 0;
        max-width: 400px;
    }
    .empty-action {
        margin-top: 1.5rem;
    }
  `]
})
export class GlassEmptyStateComponent {
    title = input.required<string>();
    description = input<string>('');
    icon = input<string>('📭');
    actionLabel = input<string>('');

    action = output<void>();
}
