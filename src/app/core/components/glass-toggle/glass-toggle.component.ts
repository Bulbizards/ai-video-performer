import { Component, input, signal, forwardRef } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-glass-toggle',
    standalone: true,
    imports: [],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => GlassToggleComponent),
            multi: true
        }
    ],
    template: `
    <label class="toggle-wrapper" [class.disabled]="disabled() || formDisabled()">
      <div class="glass-container glass-container--toggle" [class.active]="checked()"
        (click)="toggle()" (keydown.space)="toggle(); $event.preventDefault()" tabindex="0">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="toggle-track">
          <div class="toggle-knob" [class.active]="checked()">
            <div class="knob-glow"></div>
          </div>
        </div>
      </div>
      @if (label()) {
        <span class="toggle-label">{{ label() }}</span>
      }
    </label>
    `,
    styles: [`
    :host { display: inline-block; }
    .toggle-wrapper {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
      user-select: none;
    }
    .toggle-wrapper.disabled {
      opacity: 0.4;
      pointer-events: none;
    }
    .glass-container--toggle {
      width: 3.25rem;
      height: 1.75rem;
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.35s cubic-bezier(0.175, 0.885, 0.32, 2.2);
    }
    .glass-container--toggle:hover {
      transform: scale(1.05);
    }
    .glass-container--toggle.active .glass-overlay {
      background: linear-gradient(135deg, rgba(79, 172, 254, 0.55), rgba(0, 242, 254, 0.45)) !important;
    }
    .toggle-track {
      position: relative;
      z-index: 3;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      padding: 0.2rem;
    }
    .toggle-knob {
      width: 1.35rem;
      height: 1.35rem;
      border-radius: 50%;
      background: rgba(255,255,255,0.9);
      box-shadow: 0 2px 8px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.8);
      transition: all 0.35s cubic-bezier(0.175, 0.885, 0.32, 2.2);
      position: relative;
    }
    .toggle-knob.active {
      transform: translateX(1.45rem);
      background: #fff;
    }
    .knob-glow {
      position: absolute;
      inset: -2px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(79,172,254,0.3), transparent);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .toggle-knob.active .knob-glow {
      opacity: 1;
    }
    .toggle-label {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 500;
    }
  `]
})
export class GlassToggleComponent implements ControlValueAccessor {
    label = input<string>('');
    disabled = input<boolean>(false);

    checked = signal(false);
    protected formDisabled = signal(false);
    onChange: any = () => { };
    onTouched: any = () => { };

    toggle() {
        if (this.disabled() || this.formDisabled()) return;
        this.checked.set(!this.checked());
        this.onChange(this.checked());
        this.onTouched();
    }

    writeValue(value: boolean): void { this.checked.set(!!value); }
    registerOnChange(fn: any): void { this.onChange = fn; }
    registerOnTouched(fn: any): void { this.onTouched = fn; }
    setDisabledState(isDisabled: boolean): void { this.formDisabled.set(isDisabled); }
}
