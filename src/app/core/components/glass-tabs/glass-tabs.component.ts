import { Component, input, signal, contentChildren, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, group } from '@angular/animations';

@Component({
  selector: 'app-glass-tab',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (active()) {
      <div class="tab-content" [@tabContent]>
        <ng-content></ng-content>
      </div>
    }
  `,
  animations: [
    trigger('tabContent', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(10px)' }),
        animate('300ms cubic-bezier(0.25, 0.8, 0.25, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        style({ position: 'absolute', top: 0, left: 0, width: '100%' }),
        animate('200ms ease-out', style({ opacity: 0, transform: 'translateY(10px)' }))
      ])
    ])
  ],
  styles: [`
    :host { display: contents; }
    .tab-content {
      width: 100%;
      /* Position relative to container */
    }
  `]
})
export class GlassTabComponent {
  label = input<string>('');
  icon = input<string>('');
  active = signal(false);
}

@Component({
  selector: 'app-glass-tabs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-tabs">
      <!-- Header / Ink Bar -->
      <div class="tabs-header glass-container glass-container--header">
        <div class="glass-specular"></div>
        <div class="tabs-list">
          @for (tab of tabs(); track $index) {
            <div class="tab-label"
              [class.active]="activeIndex() === $index"
              (click)="selectTab($index)">
              <!-- Ripple effect or glow would go here -->
              <span class="label-content">
                @if (tab.icon()) {
                  <i class="tab-icon">{{ tab.icon() }}</i>
                }
                {{ tab.label() }}
              </span>
            </div>
          }
          <!-- Animated Ink Bar -->
          <div class="ink-bar"
               [style.left]="inkBarLeft()"
               [style.width]="inkBarWidth()">
          </div>
        </div>
      </div>

      <!-- Content Body -->
      <div class="tabs-body glass-container glass-container--body">
         <div class="glass-overlay"></div>
         <div class="body-content">
           <ng-content></ng-content>
         </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
    .glass-tabs {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    /* Header */
    .glass-container--header {
      border-radius: 0.75rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      position: relative;
    }
    .tabs-list {
      display: flex;
      position: relative;
      padding: 0 0.5rem;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .tabs-list::-webkit-scrollbar { display: none; }
    .tab-label {
      flex: 1;
      white-space: nowrap;
      min-width: fit-content;
      text-align: center;
      padding: 1rem;
      cursor: pointer;
      color: rgba(255, 255, 255, 0.5);
      font-weight: 500;
      transition: color 0.3s;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      z-index: 1;
      user-select: none;
    }
    .tab-label:hover {
      color: rgba(255, 255, 255, 0.8);
      background: rgba(255,255,255,0.02); /* Slight hover fill */
      border-radius: 0.5rem;
    }
    .tab-label.active {
      color: #fff;
    }
    .label-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .tab-icon {
      font-style: normal;
    }

    /* Ink Bar */
    .ink-bar {
      position: absolute;
      bottom: 0;
      height: 3px;
      background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
      border-radius: 3px 3px 0 0;
      transition: all 0.35s cubic-bezier(0.35, 0, 0.25, 1);
      box-shadow: 0 -2px 8px rgba(79, 172, 254, 0.4);
      z-index: 2;
    }

    /* Body */
    .glass-container--body {
      border-radius: 1rem;
      min-height: 100px; /* Prevent collapse */
      overflow: hidden; /* For slide clean clipping */
    }
    .body-content {
      padding: 1.5rem;
      position: relative;
    }
  `]
})
export class GlassTabsComponent {
  tabs = contentChildren(GlassTabComponent);
  activeIndex = signal(0);

  constructor() {
    effect(() => {
      const idx = this.activeIndex();
      this.tabs().forEach((tab, i) => tab.active.set(i === idx));
    });
  }

  selectTab(index: number) {
    this.activeIndex.set(index);
  }

  // Ink bar calculations (assuming equal width tabs for simplicity, 
  // or flex:1 behavior. Real mat-tab measures DOM elements, 
  // but CSS-based equal width is cleaner for this quick implementation)
  inkBarWidth = computed(() => {
    const count = this.tabs().length;
    return count ? (100 / count) + '%' : '0';
  });

  inkBarLeft = computed(() => {
    const count = this.tabs().length;
    const idx = this.activeIndex();
    return count ? (idx * (100 / count)) + '%' : '0';
  });
}
