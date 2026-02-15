import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassToggleComponent } from './glass-toggle.component';
import { vi } from 'vitest';

describe('GlassToggleComponent', () => {
    let component: GlassToggleComponent;
    let fixture: ComponentFixture<GlassToggleComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassToggleComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassToggleComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should toggle value on click', () => {
        expect(component.checked()).toBe(false);
        component.toggle();
        expect(component.checked()).toBe(true);
        component.toggle();
        expect(component.checked()).toBe(false);
    });

    it('should implement writeValue', () => {
        component.writeValue(true);
        expect(component.checked()).toBe(true);
    });

    it('should call onChange when toggled', () => {
        const fn = vi.fn();
        component.registerOnChange(fn);
        component.toggle();
        expect(fn).toHaveBeenCalledWith(true);
    });

    it('should render label', () => {
        fixture.componentRef.setInput('label', 'Notifications');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Notifications');
    });
});
