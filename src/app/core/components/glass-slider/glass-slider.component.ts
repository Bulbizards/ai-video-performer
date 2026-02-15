import { Component, input, signal, forwardRef, ElementRef, viewChild, AfterViewInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-glass-slider',
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => GlassSliderComponent),
            multi: true
        }
    ],
    template: `
    <div class="slider-wrapper">
      @if (showLabel()) {
        <div class="slider-header">
          <span class="slider-label">{{ label() }}</span>
          <span class="slider-value">{{ currentValue() }}{{ suffix() }}</span>
        </div>
      }
      <div class="glass-container glass-container--slider">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="slider-track">
          <div class="slider-fill" [style.width.%]="fillPercent()"></div>
          <input #sliderInput
            type="range"
            class="slider-input"
            [min]="min()"
            [max]="max()"
            [step]="step()"
            [value]="currentValue()"
            (input)="onSlide($event)"
          />
          <div class="slider-thumb" [style.left.%]="fillPercent()">
            <div class="thumb-glow"></div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    :host { display: block; margin-bottom: 1rem; }
    .slider-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .slider-label {
      color: rgba(255,255,255,0.7);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .slider-value {
      color: #fff;
      font-size: 0.85rem;
      font-weight: 700;
      font-family: monospace;
    }
    .glass-container--slider {
      position: relative;
      height: 2.5rem;
      border-radius: 9999px;
      display: flex;
      align-items: center;
      cursor: pointer;
      background: var(--lg-bg-color, rgba(255,255,255,0.08));
      border: 1px solid var(--lg-border-color, rgba(255,255,255,0.12));
      box-shadow: 0 2px 8px var(--lg-shadow, rgba(0,0,0,0.12));
    }
    .glass-container--slider:hover { transform: none; }
    .glass-overlay, .glass-specular {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
    }
    .glass-overlay { background: var(--lg-bg-color, rgba(255,255,255,0.06)); }
    .glass-specular {
      background: linear-gradient(135deg, rgba(255,255,255,0.12), transparent 60%);
      opacity: 0.5;
    }
    .slider-track {
      position: relative;
      z-index: 3;
      width: 100%;
      height: 100%;
      padding: 0 1rem;
      display: flex;
      align-items: center;
    }
    .slider-fill {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      border-radius: 9999px;
      background: linear-gradient(90deg, rgba(79,172,254,0.3), rgba(0,242,254,0.2));
      pointer-events: none;
      transition: width 0.1s ease;
    }
    .slider-input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      z-index: 5;
      margin: 0;
    }
    .slider-thumb {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 1.25rem;
      height: 1.25rem;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3), 0 0 12px rgba(79,172,254,0.3);
      pointer-events: none;
      z-index: 4;
      transition: left 0.1s ease, box-shadow 0.2s ease;
    }
    .thumb-glow {
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(79,172,254,0.25), transparent);
      pointer-events: none;
    }
  `]
})
export class GlassSliderComponent implements ControlValueAccessor {
    min = input<number>(0);
    max = input<number>(100);
    step = input<number>(1);
    label = input<string>('');
    suffix = input<string>('');
    showLabel = input<boolean>(true);

    currentValue = signal(50);
    onChange: any = () => { };
    onTouched: any = () => { };

    fillPercent() {
        const range = this.max() - this.min();
        if (range === 0) return 0;
        return ((this.currentValue() - this.min()) / range) * 100;
    }

    onSlide(event: Event) {
        const val = Number((event.target as HTMLInputElement).value);
        this.currentValue.set(val);
        this.onChange(val);
    }

    writeValue(value: number): void { this.currentValue.set(value ?? this.min()); }
    registerOnChange(fn: any): void { this.onChange = fn; }
    registerOnTouched(fn: any): void { this.onTouched = fn; }
}
