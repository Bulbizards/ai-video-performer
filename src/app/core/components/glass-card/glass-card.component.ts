import { Component, input } from '@angular/core';


@Component({
  selector: 'app-glass-card',
  standalone: true,
  imports: [],
  template: `
    <div class="glass-container glass-container--card glass-container--rounded"
      [class.glass-container--flat]="flat()">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content glass-content--column">
    
        @if (title() || icon()) {
          <div class="card-header">
            <div class="card-header-text">
              <div class="card-title-row">
                @if (icon()) {
                  <span class="card-icon">{{ icon() }}</span>
                }
                <h3 class="card-title">{{ title() }}</h3>
              </div>
              @if (subtitle()) {
                <p class="card-subtitle">{{ subtitle() }}</p>
              }
            </div>
            <div class="card-header-actions">
              <ng-content select="[card-actions]"></ng-content>
            </div>
          </div>
        }
    
        <div class="card-body">
          <ng-content></ng-content>
        </div>
    
        <div class="card-footer">
          <ng-content select="[card-footer]"></ng-content>
        </div>
      </div>
    
      <svg style="display: none">
        <filter id="lg-dist" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="70" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
    `,
  styles: [`
    :host {
      display: block;
      height: 100%;
      position: relative;
    }
    :host:has(.open), :host:has(.dropdown) {
      z-index: 9999;
    }
    .card-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .card-header-text { flex: 1; }
    .card-title-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .card-icon { font-size: 1.15rem; }
    .card-title {
      color: #fff;
      font-size: 1.125rem;
      font-weight: 700;
      margin: 0;
      text-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
    }
    .card-subtitle {
      color: rgba(255,255,255,0.5);
      font-size: 0.8rem;
      font-weight: 400;
      margin: 0.2rem 0 0;
    }
    .card-body {
      flex: 1;
      color: rgba(255, 255, 255, 0.85);
      font-weight: 400;
      font-size: 0.9rem;
      line-height: 1.5;
    }
    .card-footer:empty { display: none; }
    .card-footer {
      margin-top: 1rem;
      padding-top: 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.1);
      display: flex;
      gap: 0.5rem;
      justify-content: flex-end;
    }
    .glass-content--column {
      padding: 1.5rem;
    }
    .glass-container--flat {
      box-shadow: none;
    }
    .glass-container--flat:hover {
      transform: none;
      box-shadow: none;
    }
  `]
})
export class GlassCardComponent {
  title = input<string>('');
  subtitle = input<string>('');
  icon = input<string>('');
  flat = input<boolean>(false);
}
