import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassSpinnerComponent } from './glass-spinner.component';

describe('GlassSpinnerComponent', () => {
    let component: GlassSpinnerComponent;
    let fixture: ComponentFixture<GlassSpinnerComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassSpinnerComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassSpinnerComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default size "md"', () => {
        expect(component.size()).toBe('md');
    });

    it('should render spinner ring', () => {
        const el = fixture.nativeElement as HTMLElement;
        expect(el.querySelector('.spinner-ring')).toBeTruthy();
    });

    it('should render label when provided', () => {
        fixture.componentRef.setInput('label', 'Loading...');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Loading...');
    });

    it('should not render label when empty', () => {
        expect(fixture.nativeElement.querySelector('.spinner-label')).toBeFalsy();
    });

    it('should apply size class', () => {
        fixture.componentRef.setInput('size', 'lg');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.spinner-lg')).toBeTruthy();
    });
});
