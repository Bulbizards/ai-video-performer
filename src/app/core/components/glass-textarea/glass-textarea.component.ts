import { Component, input, signal, forwardRef } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-glass-textarea',
  standalone: true,
  imports: [FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => GlassTextareaComponent),
      multi: true
    }
  ],
  template: `
    <div class="glass-container glass-container--input">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content textarea-content">
        <div class="textarea-wrapper">
          <textarea
            [id]="inputId()"
            [placeholder]="focused ? placeholder() : ' '"
            [(ngModel)]="value"
            (focus)="focused = true"
            (blur)="onBlur()"
            [disabled]="disabled() || formDisabled()"
            [rows]="rows()"
            class="glass-textarea-field"
          ></textarea>
          <label [for]="inputId()" class="floating-label" [class.active]="!!value || focused">{{ label() }}</label>
        </div>
      </div>

      <svg style="display: none">
        <filter id="lg-dist-textarea" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.012" numOctaves="2" seed="77" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="1.5" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="20" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  `,
  styles: [`
    :host { display: block; margin-bottom: 1rem; }
    .glass-container--input:hover { transform: none; }
    .glass-container--input .glass-overlay {
      background: rgba(255, 255, 255, 0.05); /* Very transparent */
    }
    .textarea-content { padding: 0; width: 100%; }
    .textarea-wrapper { position: relative; width: 100%; }
    .glass-textarea-field {
      width: 100%;
      padding: 1.25rem 1rem 0.5rem;
      background: transparent;
      border: none;
      font-family: inherit;
      color: var(--lg-text);
      font-size: 1rem;
      outline: none;
      resize: vertical;
      min-height: 5rem;
      line-height: 1.5;
    }
    .glass-textarea-field:disabled { opacity: 0.5; cursor: not-allowed; }
    .glass-textarea-field::placeholder {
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
    .glass-textarea-field:focus ~ .floating-label,
    .floating-label.active {
      top: 0.2rem;
      font-size: 0.7rem;
      color: var(--liquid-1);
      font-weight: 700;
    }
  `]
})
export class GlassTextareaComponent implements ControlValueAccessor {
  label = input<string>('');
  placeholder = input<string>(' ');
  rows = input<number>(4);
  inputId = input<string>('textarea-' + Math.random().toString(36).substr(2, 9));
  disabled = input<boolean>(false);

  protected innerValue = '';
  focused = false;
  protected formDisabled = signal(false);

  onChange: any = () => { };
  onTouched: any = () => { };

  onBlur() {
    this.focused = false;
    this.onTouched();
  }

  get value(): string { return this.innerValue; }
  set value(v: string) {
    if (v !== this.innerValue) {
      this.innerValue = v;
      this.onChange(v);
    }
  }

  writeValue(value: string): void { this.innerValue = value || ''; }
  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.formDisabled.set(isDisabled); }
}
