import { Component, input, signal, forwardRef } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-glass-input',
  standalone: true,
  imports: [FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => GlassInputComponent),
      multi: true
    }
  ],
  template: `
    <div class="glass-container glass-container--input">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content input-content">
        <div class="input-wrapper">
          <input
            [id]="inputId()"
            [type]="type()"
            [placeholder]="focused ? placeholder() : ' '"
            [(ngModel)]="value"
            (focus)="focused = true"
            (blur)="onBlur()"
            [disabled]="disabled() || formDisabled()"
            class="glass-input-field"
            [class.has-value]="!!value"
          />
          <label [for]="inputId()" class="floating-label" [class.active]="!!value || focused">{{ label() }}</label>
        </div>
      </div>

      <!-- SVG Filter Definition -->
      <svg style="display: none">
        <filter id="lg-dist-input" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="2" seed="55" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.5" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="20" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      margin-bottom: 1rem;
    }
    .glass-container--input {
      transition: all 0.3s ease;
    }
    .glass-container--input:hover {
      transform: none;
    }
    .glass-container--input .glass-overlay {
      background: rgba(255, 255, 255, 0.05); /* Very transparent on top of card */
    }
    .input-content {
      padding: 0;
      width: 100%;
    }
    .input-wrapper {
      position: relative;
      width: 100%;
    }
    .glass-input-field {
      width: 100%;
      padding: 1rem 1rem 0.5rem;
      background: transparent;
      border: none;
      font-family: inherit;
      color: var(--lg-text);
      font-size: 1rem;
      outline: none;
    }
    .glass-input-field:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .glass-input-field::placeholder {
      color: var(--lg-text-muted);
      opacity: 0.7;
      transition: opacity 0.2s ease;
    }
    .floating-label {
      position: absolute;
      left: 1rem;
      top: 0.9rem;
      color: var(--lg-text-muted);
      pointer-events: none;
      transition: all 0.2s ease;
      font-size: 0.95rem;
      font-weight: 500;
    }
    .glass-input-field:focus ~ .floating-label,
    .floating-label.active {
      top: 0.2rem;
      font-size: 0.7rem;
      color: var(--liquid-1);
      font-weight: 700;
    }
  `]
})
export class GlassInputComponent implements ControlValueAccessor {
  label = input<string>('');
  placeholder = input<string>(' ');
  type = input<string>('text');
  inputId = input<string>('input-' + Math.random().toString(36).substr(2, 9));

  protected innerValue = '';
  disabled = input<boolean>(false);
  focused = false;

  onChange: any = () => { };
  onTouched: any = () => { };

  onBlur() {
    this.focused = false;
    this.onTouched();
  }

  get value(): string {
    return this.innerValue;
  }

  set value(v: string) {
    if (v !== this.innerValue) {
      this.innerValue = v;
      this.onChange(v);
    }
  }

  writeValue(value: string): void {
    this.innerValue = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  protected formDisabled = signal(false);

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
