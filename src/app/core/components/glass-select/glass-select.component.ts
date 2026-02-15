import { Component, input, signal, forwardRef, ElementRef, HostListener } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
}

@Component({
  selector: 'app-glass-select',
  standalone: true,
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => GlassSelectComponent),
      multi: true
    }
  ],
  host: {
    '[class.open]': 'isOpen()',
    '[style.z-index]': 'isOpen() ? "9999" : "auto"'
  },
  template: `
    <div class="select-wrapper">
      @if (label()) {
        <label class="select-label" [class.floated]="isOpen() || !!selectedValue()">{{ label() }}</label>
      }
      <div class="glass-container glass-container--select" [class.open]="isOpen()"
        (click)="toggleDropdown()" (keydown.escape)="close()">
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="select-display" [class.has-label]="!!label()">
          @if (selectedValue()) {
            <span class="select-text">
              {{ selectedLabel() }}
            </span>
          }
          @if (!selectedValue() && (!label() || isOpen())) {
            <span class="select-placeholder">
              {{ placeholder() }}
            </span>
          }
          <svg class="select-chevron" [class.rotated]="isOpen()" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
    
      <!-- Dropdown -->
      @if (isOpen()) {
        <div class="dropdown glass-container">
          <div class="glass-filter"></div>
          <div class="glass-overlay"></div>
          <div class="glass-specular"></div>
          <div class="dropdown-list">
            @for (opt of options(); track opt) {
              <div class="dropdown-item"
                [class.selected]="selectedValue() === opt.value"
                (click)="selectOption(opt); $event.stopPropagation()">
                @if (opt.icon) {
                  <span class="item-icon">{{ opt.icon }}</span>
                }
                <span class="item-label">{{ opt.label }}</span>
                @if (selectedValue() === opt.value) {
                  <div class="selected-indicator"></div>
                  <svg class="check-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
    `,
  styles: [`
    :host { display: block; margin-bottom: 1rem; position: relative; width: 100%; }
    .select-wrapper { position: relative; width: 100%; }
    
    /* Ensure the wrapper of an open select is above EVERYTHING ELSE in the layout */
    .select-wrapper:has(.open), 
    .select-wrapper:has(.dropdown) { 
      z-index: 9999; 
    }

    .select-label {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--lg-text-muted);
      pointer-events: none;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      font-size: 0.95rem;
      font-weight: 500;
      z-index: 10;
    }
    .select-label.floated {
      top: 0.35rem;
      transform: none;
      font-size: 0.7rem;
      color: var(--liquid-1);
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .glass-container--select {
      cursor: pointer;
      border-radius: 0.75rem;
      background: rgba(0, 0, 0, 0.02); 
      box-shadow: 
          inset 0 2px 4px rgba(0, 0, 0, 0.05),
          0 1px 2px rgba(255, 255, 255, 0.1);
      transition: all 0.3s ease;
    }
    .glass-container--select:hover { 
      background: rgba(255, 255, 255, 0.03);
      box-shadow: 
          inset 0 2px 4px rgba(0, 0, 0, 0.02),
          0 4px 12px rgba(0, 0, 0, 0.1);
    }
    .glass-container--select .glass-overlay { opacity: 0 !important; }
    
    .select-display {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1rem;
      width: 100%;
      min-height: 3.25rem;
    }
    .select-text { color: var(--lg-text); font-weight: 600; font-size: 0.95rem; }
    .select-placeholder { color: var(--lg-text-muted); font-size: 0.95rem; }
    .has-label .select-text, .has-label .select-placeholder { padding-top: 0.75rem; }

    .select-chevron {
      width: 1.25rem;
      height: 1.25rem;
      color: var(--lg-text);
      opacity: 0.5;
      transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
      flex-shrink: 0;
      margin-left: auto;
    }
    .select-chevron.rotated { transform: rotate(180deg); opacity: 1; color: var(--liquid-1); }

    /* Dropdown */
    .dropdown {
      position: absolute;
      top: calc(100% + 0.5rem);
      left: 0;
      right: 0;
      z-index: 10000;
      max-height: 16rem;
      overflow-y: auto;
      border-radius: 1rem !important;
      cursor: default;
      animation: dropIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      background: rgba(15, 23, 42, 0.8) !important;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
    }
    
    @keyframes dropIn {
      from { opacity: 0; transform: translateY(-10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .dropdown-list {
      position: relative;
      z-index: 3;
      padding: 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .dropdown-item {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 0.85rem;
      border-radius: 0.65rem;
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .dropdown-item:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      padding-left: 1rem;
    }

    .dropdown-item.selected {
      background: rgba(79, 172, 254, 0.15);
      color: #fff;
      font-weight: 700;
    }

    .selected-indicator {
      position: absolute;
      left: 0;
      top: 20%;
      bottom: 20%;
      width: 3px;
      background: var(--liquid-1);
      border-radius: 0 2px 2px 0;
      box-shadow: 0 0 10px var(--liquid-1);
    }

    .item-icon { font-size: 1.1rem; }
    .item-label { flex: 1; }

    .check-mark {
      width: 1rem;
      height: 1rem;
      color: var(--liquid-1);
      filter: drop-shadow(0 0 5px var(--liquid-1));
    }
  `]
})
export class GlassSelectComponent implements ControlValueAccessor {
  label = input<string>('');
  placeholder = input<string>('Select...');
  options = input<SelectOption[]>([]);
  disabled = input<boolean>(false);

  isOpen = signal(false);
  selectedValue = signal<string>('');
  protected formDisabled = signal(false);

  onChange: any = () => { };
  onTouched: any = () => { };

  constructor(private elRef: ElementRef) { }

  @HostListener('document:click', ['$event'])
  onDocClick(e: Event) {
    if (!this.elRef.nativeElement.contains(e.target)) this.close();
  }

  selectedLabel(): string {
    const opts = this.options();
    const found = opts.find(o => o.value === this.selectedValue());
    return found ? (found.icon ? found.icon + ' ' + found.label : found.label) : '';
  }

  toggleDropdown() {
    if (this.disabled() || this.formDisabled()) return;
    this.isOpen.set(!this.isOpen());
  }

  close() { this.isOpen.set(false); }

  selectOption(opt: SelectOption) {
    this.selectedValue.set(opt.value);
    this.onChange(opt.value);
    this.onTouched();
    this.close();
  }

  writeValue(value: string): void { this.selectedValue.set(value || ''); }
  registerOnChange(fn: any): void { this.onChange = fn; }
  registerOnTouched(fn: any): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.formDisabled.set(isDisabled); }
}

