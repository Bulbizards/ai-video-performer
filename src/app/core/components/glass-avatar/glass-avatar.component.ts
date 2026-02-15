import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-glass-avatar',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="avatar-wrapper" [ngClass]="'avatar-' + size()">
      <div class="glass-container glass-container--avatar">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="avatar-inner">
          @if (src()) {
            <img [src]="src()" [alt]="initials() || 'avatar'" class="avatar-img" />
          }
          @if (!src()) {
            <span class="avatar-initials">{{ initials() }}</span>
          }
        </div>
      </div>
      @if (status()) {
        <span class="status-dot" [ngClass]="'status-' + status()"></span>
      }
    </div>
    `,
    styles: [`
    :host { display: inline-block; }
    .avatar-wrapper { position: relative; display: inline-block; }
    .glass-container--avatar {
      border-radius: 50%;
      cursor: default;
      overflow: hidden;
    }
    .glass-container--avatar:hover { transform: scale(1.08); }
    .avatar-inner {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
    }
    .avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }
    .avatar-initials {
      font-weight: 700;
      color: #fff;
      text-shadow: 0 0 4px rgba(0,0,0,0.3);
      text-transform: uppercase;
    }

    /* Sizes */
    .avatar-sm .glass-container--avatar { width: 2rem; height: 2rem; }
    .avatar-sm .avatar-initials { font-size: 0.7rem; }
    .avatar-md .glass-container--avatar { width: 2.75rem; height: 2.75rem; }
    .avatar-md .avatar-initials { font-size: 0.9rem; }
    .avatar-lg .glass-container--avatar { width: 4rem; height: 4rem; }
    .avatar-lg .avatar-initials { font-size: 1.3rem; }
    .avatar-xl .glass-container--avatar { width: 5.5rem; height: 5.5rem; }
    .avatar-xl .avatar-initials { font-size: 1.8rem; }

    /* Status dot */
    .status-dot {
      position: absolute;
      bottom: 2px;
      right: 2px;
      width: 0.65rem;
      height: 0.65rem;
      border-radius: 50%;
      border: 2px solid rgba(0,0,0,0.3);
      z-index: 4;
    }
    .status-online { background: #10b981; box-shadow: 0 0 6px rgba(16,185,129,0.6); }
    .status-offline { background: #6b7280; }
    .status-busy { background: #ef4444; box-shadow: 0 0 6px rgba(239,68,68,0.6); }
    .status-away { background: #f59e0b; box-shadow: 0 0 6px rgba(245,158,11,0.6); }
  `]
})
export class GlassAvatarComponent {
    src = input<string>('');
    initials = input<string>('');
    size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
    status = input<'' | 'online' | 'offline' | 'busy' | 'away'>('');
}
