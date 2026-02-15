import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassSelectComponent } from './glass-select.component';
import { vi } from 'vitest';

describe('GlassSelectComponent', () => {
    let component: GlassSelectComponent;
    let fixture: ComponentFixture<GlassSelectComponent>;

    const testOptions = [
        { value: 'fr', label: 'France', icon: '🇫🇷' },
        { value: 'us', label: 'United States', icon: '🇺🇸' },
        { value: 'jp', label: 'Japan', icon: '🇯🇵' },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassSelectComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassSelectComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('options', testOptions);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render label', () => {
        fixture.componentRef.setInput('label', 'Country');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Country');
    });

    it('should show placeholder when no value selected', () => {
        fixture.componentRef.setInput('placeholder', 'Select a country');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Select a country');
    });

    it('should implement writeValue', () => {
        component.writeValue('fr');
        expect(component.selectedValue()).toBe('fr');
    });

    it('should toggle dropdown', () => {
        expect(component.isOpen()).toBe(false);
        component.toggleDropdown();
        expect(component.isOpen()).toBe(true);
        component.toggleDropdown();
        expect(component.isOpen()).toBe(false);
    });

    it('should select an option', () => {
        const fn = vi.fn();
        component.registerOnChange(fn);
        component.selectOption(testOptions[1]);
        expect(component.selectedValue()).toBe('us');
        expect(fn).toHaveBeenCalledWith('us');
        expect(component.isOpen()).toBe(false);
    });
});
