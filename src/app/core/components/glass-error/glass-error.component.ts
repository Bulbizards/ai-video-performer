import { Component, input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GlassButtonComponent } from '../glass-button/glass-button.component';

@Component({
  selector: 'app-glass-error',
  standalone: true,
  imports: [CommonModule, GlassButtonComponent],
  template: `
    <div class="error-page">
      <div class="glass-container glass-container--card error-card">
        <div class="glass-filter"></div>
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="glass-content error-content">
          <div class="error-code">{{ errorCode() }}</div>
          <h1 class="error-title">{{ title() }}</h1>
          <p class="error-message">{{ message() }}</p>
          <div class="error-actions">
            <app-glass-button variant="primary" (click)="goHome()">
              Return Home
            </app-glass-button>
          </div>
        </div>
        
        <!-- Turbulent Noise for "Glitch" effect on text if desired, or just glass bg -->
        <svg style="display: none">
            <filter id="lg-dist-err" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise"/>
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" />
            </filter>
        </svg>
      </div>
    </div>
  `,
  styles: [`
    :host {
        display: block;
        height: 100%;
        width: 100%;
    }
    .error-page {
        height: 100%;
        min-height: 60vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        perspective: 1000px;
    }
    .error-card {
        max-width: 800px;
        width: 100%;
        text-align: center;
        animation: floatError 6s ease-in-out infinite;
    }
    .error-content {
        padding: 4rem 3rem;
    }
    
    /* Liquid Text Effect for Error Code */
    .error-code {
        font-size: 6rem;
        font-weight: 900;
        line-height: 1;
        margin-bottom: 0.5rem;
        background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.1));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        position: relative;
        /* Optional: Add a subtle blur or distortion */
        filter: drop-shadow(0 10px 20px rgba(0,0,0,0.2));
    }
    
    .error-title {
        font-size: 1.5rem;
        font-weight: 700;
        color: #fff;
        margin: 0 0 1rem;
    }
    
    .error-message {
        color: rgba(255,255,255,0.6);
        font-size: 1rem;
        margin: 0 0 2rem;
        line-height: 1.6;
    }
    
    @keyframes floatError {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
  `]
})
export class GlassErrorComponent {
  errorCode = input<number | string>('404');
  title = input<string>('Page Not Found');
  message = input<string>("The page you're looking for doesn't seem to exist or has been moved.");
  homeRoute = input<string>('/');

  private router = inject(Router);

  goHome() {
    this.router.navigateByUrl(this.homeRoute());
  }
}
