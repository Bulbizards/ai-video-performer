import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glass-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (isOpen()) {
      <div class="drawer-backdrop" (click)="requestClose()"></div>
      <div class="glass-container glass-container--drawer" [class.drawer-open]="isOpen()">
        <div class="glass-filter"></div>
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        
        <div class="glass-content drawer-content">
          <header class="drawer-header">
            <h2 class="drawer-title">{{ title() }}</h2>
            <button class="drawer-close" (click)="requestClose()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </header>
          
          <div class="drawer-body">
            <ng-content></ng-content>
          </div>
          
          <div class="drawer-footer">
            <ng-content select="[drawer-footer]"></ng-content>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(4px);
      z-index: 3000;
      animation: fadeIn 0.3s ease-out;
    }

    .glass-container--drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 400px;
      max-width: 90vw;
      z-index: 3100;
      border-radius: 0;
      border-left: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: -10px 0 30px rgba(0, 0, 0, 0.3);
      transform: translateX(100%);
      transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .drawer-open {
      transform: translateX(0);
    }

    .drawer-content {
      height: 100vh;
      display: flex;
      flex-direction: column;
      padding: 0 !important;
      overflow: hidden;
    }

    .drawer-header {
      flex: 0 0 auto;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 4.5rem;
    }

    .drawer-title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 700;
      color: #fff;
      display: flex;
      align-items: center;
      line-height: normal;
    }

    .drawer-close {
      background: rgba(255, 255, 255, 0.1);
      border: none;
      border-radius: 50%;
      width: 2.25rem;
      height: 2.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255, 255, 255, 0.5);
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .drawer-close:hover {
      background: rgba(255, 255, 255, 0.2);
      color: #fff;
      transform: scale(1.05);
    }

    .drawer-close svg {
      width: 1.15rem;
      height: 1.15rem;
    }

    .drawer-body {
      flex: 1 1 auto;
      padding: 1.5rem;
      overflow-y: auto;
      overflow-x: hidden;
      color: rgba(255, 255, 255, 0.8);
      scrollbar-width: thin;
      scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
    }

    .drawer-footer {
      flex: 0 0 auto;
      padding: 1.5rem;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 1.25rem;
      background: rgba(255, 255, 255, 0.02);
      margin-top: auto;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class GlassDrawerComponent {
  isOpen = input<boolean>(false);
  title = input<string>('Details');
  close = output<void>();

  requestClose() {
    this.close.emit();
  }
}
