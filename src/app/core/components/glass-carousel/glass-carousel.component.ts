import { Component, input, signal, computed, OnInit, OnDestroy } from '@angular/core';

@Component({
    selector: 'app-glass-carousel',
    standalone: true,
    template: `
    <div class="carousel">
      <div class="glass-container glass-container--card carousel-glass">
        <div class="glass-filter"></div>
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="glass-content carousel-content">

          <!-- Slides -->
          <div class="slides-wrapper">
            <div class="slides-track" [style.transform]="'translateX(-' + (currentIndex() * 100) + '%)'">
              @for (slide of slides(); track $index) {
                <div class="slide">
                  @if (slide.image) {
                    <div class="slide-image" [style.backgroundImage]="'url(' + slide.image + ')'"></div>
                  }
                  <div class="slide-body">
                    @if (slide.title) {
                      <h3 class="slide-title">{{ slide.title }}</h3>
                    }
                    @if (slide.description) {
                      <p class="slide-description">{{ slide.description }}</p>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Navigation Arrows -->
          <button class="nav-btn nav-prev" (click)="prev()" [class.hidden]="currentIndex() === 0 && !loop()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button class="nav-btn nav-next" (click)="next()" [class.hidden]="currentIndex() === slides().length - 1 && !loop()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <polyline points="9 6 15 12 9 18"/>
            </svg>
          </button>

          <!-- Dots -->
          @if (showDots()) {
            <div class="dots">
              @for (slide of slides(); track $index) {
                <button class="dot" [class.active]="currentIndex() === $index"
                  (click)="goTo($index)">
                </button>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
    styles: [`
    :host { display: block; }
    .carousel { position: relative; }
    .carousel-glass {
      border-radius: 1.5rem;
      overflow: hidden;
      cursor: default;
    }
    .carousel-glass:hover { transform: none; }
    .carousel-content {
      padding: 0;
      position: relative;
    }

    /* Slides */
    .slides-wrapper {
      overflow: hidden;
      border-radius: 1.5rem;
    }
    .slides-track {
      display: flex;
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      will-change: transform;
    }
    .slide {
      flex: 0 0 100%;
      min-height: 14rem;
      display: flex;
      flex-direction: column;
    }
    .slide-image {
      width: 100%;
      height: 10rem;
      background-size: cover;
      background-position: center;
      position: relative;
    }
    .slide-image::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.6));
    }
    .slide-body {
      padding: 1.25rem 1.5rem;
    }
    .slide-title {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      color: #fff;
      text-shadow: 0 0 3px rgba(0,0,0,0.3);
    }
    .slide-description {
      margin: 0.35rem 0 0;
      font-size: 0.85rem;
      color: rgba(255,255,255,0.65);
      line-height: 1.5;
    }

    /* Nav Buttons */
    .nav-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 2.25rem;
      height: 2.25rem;
      border: none;
      border-radius: 50%;
      background: rgba(0,0,0,0.35);
      backdrop-filter: blur(8px);
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
      transition: all 0.2s ease;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .nav-btn:hover {
      background: rgba(0,0,0,0.55);
      transform: translateY(-50%) scale(1.08);
    }
    .nav-btn:active { transform: translateY(-50%) scale(0.95); }
    .nav-btn.hidden { opacity: 0.2; pointer-events: none; }
    .nav-btn svg { width: 1rem; height: 1rem; }
    .nav-prev { left: 0.75rem; }
    .nav-next { right: 0.75rem; }

    /* Dots */
    .dots {
      position: absolute;
      bottom: 0.75rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 0.4rem;
      z-index: 10;
    }
    .dot {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.3);
      cursor: pointer;
      padding: 0;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 2.2);
    }
    .dot:hover { background: rgba(255,255,255,0.5); transform: scale(1.3); }
    .dot.active {
      background: #fff;
      width: 1.25rem;
      border-radius: 9999px;
      box-shadow: 0 0 8px rgba(79,172,254,0.4);
    }
  `]
})
export class GlassCarouselComponent implements OnInit, OnDestroy {
    slides = input<CarouselSlide[]>([]);
    autoplay = input<boolean>(false);
    interval = input<number>(4000);
    loop = input<boolean>(true);
    showDots = input<boolean>(true);

    currentIndex = signal(0);
    private timer: any;

    ngOnInit() {
        if (this.autoplay()) this.startAutoplay();
    }

    ngOnDestroy() {
        this.stopAutoplay();
    }

    next() {
        const total = this.slides().length;
        if (this.currentIndex() < total - 1) {
            this.currentIndex.update(i => i + 1);
        } else if (this.loop()) {
            this.currentIndex.set(0);
        }
        this.resetAutoplay();
    }

    prev() {
        if (this.currentIndex() > 0) {
            this.currentIndex.update(i => i - 1);
        } else if (this.loop()) {
            this.currentIndex.set(this.slides().length - 1);
        }
        this.resetAutoplay();
    }

    goTo(index: number) {
        this.currentIndex.set(index);
        this.resetAutoplay();
    }

    private startAutoplay() {
        this.timer = setInterval(() => this.next(), this.interval());
    }

    private stopAutoplay() {
        if (this.timer) clearInterval(this.timer);
    }

    private resetAutoplay() {
        if (this.autoplay()) {
            this.stopAutoplay();
            this.startAutoplay();
        }
    }
}

export interface CarouselSlide {
    title?: string;
    description?: string;
    image?: string;
}
