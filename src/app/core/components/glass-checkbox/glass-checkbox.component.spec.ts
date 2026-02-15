import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassCheckboxComponent } from './glass-checkbox.component';

describe('GlassCheckboxComponent', () => {
    let component: GlassCheckboxComponent;
    let fixture: ComponentFixture<GlassCheckboxComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassCheckboxComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassCheckboxComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should toggle on click', () => {
        expect(component.checked()).toBe(false);
        component.toggle();
        expect(component.checked()).toBe(true);
    });

    it('should implement writeValue', () => {
        component.writeValue(true);
        expect(component.checked()).toBe(true);
    });

    it('should render label', () => {
        fixture.componentRef.setInput('label', 'Accept Terms');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Accept Terms');
    });
});
