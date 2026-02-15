import { Component, input, signal, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface RadioOption {
    value: string;
    label: string;
    description?: string;
}

@Component({
    selector: 'app-glass-radio-group',
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => GlassRadioGroupComponent),
            multi: true
        }
    ],
    template: `
    <fieldset class="radio-group" [class]="'layout-' + layout()">
      @if (label()) {
        <legend class="group-label">{{ label() }}</legend>
      }
      @for (option of options(); track option.value) {
        <label class="radio-option" [class.selected]="selectedValue() === option.value"
               (click)="selectOption(option.value)">
          <div class="glass-container glass-container--radio" [class.checked]="selectedValue() === option.value">
            <div class="glass-overlay"></div>
            <div class="glass-specular"></div>
            <div class="radio-circle">
              <div class="radio-dot" [class.active]="selectedValue() === option.value"></div>
            </div>
          </div>
          <div class="radio-text">
            <span class="radio-label">{{ option.label }}</span>
            @if (option.description) {
              <span class="radio-description">{{ option.description }}</span>
            }
          </div>
        </label>
      }
    </fieldset>
  `,
    styles: [`
    :host { display: block; margin-bottom: 1rem; }
    .radio-group {
      border: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .layout-horizontal {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .group-label {
      color: rgba(255,255,255,0.5);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 0.5rem;
    }
    .radio-option {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      cursor: pointer;
      padding: 0.35rem 0;
      user-select: none;
    }
    .glass-container--radio {
      width: 1.4rem;
      height: 1.4rem;
      border-radius: 50%;
      flex-shrink: 0;
      margin-top: 0.1rem;
      position: relative;
      background: var(--lg-bg-color, rgba(255,255,255,0.08));
      border: 1px solid var(--lg-border-color, rgba(255,255,255,0.15));
      box-shadow: 0 2px 6px var(--lg-shadow, rgba(0,0,0,0.1));
      transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 2.2);
      cursor: pointer;
    }
    .glass-container--radio:hover { transform: scale(1.12); }
    .glass-container--radio.checked {
      border-color: rgba(79,172,254,0.5);
      box-shadow: 0 0 12px rgba(79,172,254,0.2);
    }
    .glass-container--radio.checked .glass-overlay {
      background: linear-gradient(135deg, rgba(79,172,254,0.3), rgba(0,242,254,0.2)) !important;
    }
    .glass-overlay, .glass-specular {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      pointer-events: none;
    }
    .glass-overlay { background: var(--lg-bg-color, rgba(255,255,255,0.06)); }
    .glass-specular {
      background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent 60%);
      opacity: 0.4;
    }
    .radio-circle {
      position: relative;
      z-index: 3;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .radio-dot {
      width: 0.55rem;
      height: 0.55rem;
      border-radius: 50%;
      background: #fff;
      transform: scale(0);
      transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 2.2);
      box-shadow: 0 0 8px rgba(79,172,254,0.4);
    }
    .radio-dot.active { transform: scale(1); }
    .radio-text {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }
    .radio-label {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 500;
    }
    .radio-description {
      color: rgba(255,255,255,0.45);
      font-size: 0.78rem;
      line-height: 1.3;
    }
  `]
})
export class GlassRadioGroupComponent implements ControlValueAccessor {
    label = input<string>('');
    options = input<RadioOption[]>([]);
    layout = input<'vertical' | 'horizontal'>('vertical');

    selectedValue = signal<string>('');
    onChange: any = () => { };
    onTouched: any = () => { };

    selectOption(value: string) {
        this.selectedValue.set(value);
        this.onChange(value);
        this.onTouched();
    }

    writeValue(value: string): void { this.selectedValue.set(value || ''); }
    registerOnChange(fn: any): void { this.onChange = fn; }
    registerOnTouched(fn: any): void { this.onTouched = fn; }
}
