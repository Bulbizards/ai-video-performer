import { Component, input, signal, forwardRef } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-glass-checkbox',
    standalone: true,
    imports: [],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => GlassCheckboxComponent),
            multi: true
        }
    ],
    template: `
    <label class="checkbox-wrapper" [class.disabled]="disabled() || formDisabled()">
      <div class="glass-container glass-container--checkbox" [class.checked]="checked()"
        (click)="toggle()" (keydown.space)="toggle(); $event.preventDefault()" tabindex="0">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="check-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" [attr.stroke-dasharray]="checked() ? '30' : '30'" [attr.stroke-dashoffset]="checked() ? '0' : '30'" />
          </svg>
        </div>
      </div>
      @if (label()) {
        <span class="checkbox-label">{{ label() }}</span>
      }
    </label>
    `,
    styles: [`
    :host { display: inline-block; }
    .checkbox-wrapper {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      cursor: pointer;
      user-select: none;
    }
    .checkbox-wrapper.disabled {
      opacity: 0.4;
      pointer-events: none;
    }
    .glass-container--checkbox {
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 0.45rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 2.2);
    }
    .glass-container--checkbox:hover {
      transform: scale(1.15);
    }
    .glass-container--checkbox.checked .glass-overlay {
      background: linear-gradient(135deg, rgba(79, 172, 254, 0.6), rgba(0, 242, 254, 0.5)) !important;
    }
    .check-icon {
      position: relative;
      z-index: 3;
      width: 1rem;
      height: 1rem;
      color: #fff;
    }
    .check-icon svg {
      width: 100%;
      height: 100%;
    }
    .check-icon svg polyline {
      transition: stroke-dashoffset 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.5);
    }
    .checkbox-label {
      color: #fff;
      font-size: 0.9rem;
      font-weight: 500;
    }
  `]
})
export class GlassCheckboxComponent implements ControlValueAccessor {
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
