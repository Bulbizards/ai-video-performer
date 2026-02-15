import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-glass-modal',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (isOpen()) {
      <div class="modal-backdrop" (click)="onBackdropClick($event)">
        <div class="modal-wrapper" [ngClass]="'modal-' + size()">
          <div class="glass-container glass-container--card glass-container--modal">
            <div class="glass-filter"></div>
            <div class="glass-overlay"></div>
            <div class="glass-specular"></div>
            <div class="glass-content glass-content--column modal-content">
              <div class="modal-header">
                <h2 class="modal-title">{{ title() }}</h2>
                <button class="modal-close" (click)="close()">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
              <div class="modal-body">
                <ng-content></ng-content>
              </div>
              <div class="modal-footer">
                <ng-content select="[modal-footer]"></ng-content>
              </div>
            </div>
          </div>
        </div>
      </div>
    }
    
    <svg style="display:none">
      <filter id="lg-dist-modal" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.006" numOctaves="2" seed="33" result="noise"/>
        <feGaussianBlur in="noise" stdDeviation="2.5" result="blurred"/>
        <feDisplacementMap in="SourceGraphic" in2="blurred" scale="60" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
    </svg>
    `,
    styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(8px);
      animation: fadeIn 0.2s ease;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .modal-wrapper {
      animation: scaleIn 0.3s cubic-bezier(0.175,0.885,0.32,1.275);
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.9) translateY(10px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .modal-sm { width: 24rem; }
    .modal-md { width: 32rem; }
    .modal-lg { width: 44rem; }
    .glass-container--modal {
      border-radius: 1.5rem !important;
      cursor: default;
    }
    .glass-container--modal:hover { transform: none; }
    .modal-content { padding: 1.5rem; gap: 1rem; }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .modal-title {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 700;
      color: #fff;
    }
    .modal-close {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border: none;
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      cursor: pointer;
      color: rgba(255,255,255,0.6);
      transition: all 0.2s ease;
    }
    .modal-close:hover {
      background: rgba(255,255,255,0.2);
      color: #fff;
    }
    .modal-close svg { width: 1rem; height: 1rem; }
    .modal-body {
      color: rgba(255,255,255,0.8);
      font-size: 0.95rem;
      line-height: 1.6;
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 0.5rem;
      border-top: 1px solid rgba(255,255,255,0.1);
    }
    .modal-footer:empty { display: none; }
  `]
})
export class GlassModalComponent {
    isOpen = input<boolean>(false);
    title = input<string>('');
    size = input<'sm' | 'md' | 'lg'>('md');
    closed = output<void>();

    close() { this.closed.emit(); }

    onBackdropClick(e: Event) {
        if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
            this.close();
        }
    }
}
