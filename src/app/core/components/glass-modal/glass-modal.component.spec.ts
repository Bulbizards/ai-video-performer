import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassModalComponent } from './glass-modal.component';
import { vi } from 'vitest';

describe('GlassModalComponent', () => {
    let component: GlassModalComponent;
    let fixture: ComponentFixture<GlassModalComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassModalComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassModalComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should not render when closed', () => {
        expect(fixture.nativeElement.querySelector('.modal-backdrop')).toBeFalsy();
    });

    it('should render when open', () => {
        fixture.componentRef.setInput('isOpen', true);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.modal-backdrop')).toBeTruthy();
    });

    it('should render title', () => {
        fixture.componentRef.setInput('isOpen', true);
        fixture.componentRef.setInput('title', 'Test Modal');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Test Modal');
    });

    it('should emit closed on close button click', () => {
        fixture.componentRef.setInput('isOpen', true);
        fixture.detectChanges();
        const spy = vi.fn();
        component.closed.subscribe(spy);

        const closeBtn = fixture.nativeElement.querySelector('.modal-close');
        closeBtn.click();
        fixture.detectChanges();

        expect(spy).toHaveBeenCalled();
    });

    it('should have default size "md"', () => {
        expect(component.size()).toBe('md');
    });
});
