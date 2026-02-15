import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassAlertComponent } from './glass-alert.component';

describe('GlassAlertComponent', () => {
    let component: GlassAlertComponent;
    let fixture: ComponentFixture<GlassAlertComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassAlertComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassAlertComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default type "info"', () => {
        expect(component.type()).toBe('info');
    });

    it('should be dismissible by default', () => {
        expect(component.dismissible()).toBe(true);
    });

    it('should dismiss on click', () => {
        component.dismiss();
        expect(component.dismissed).toBe(true);
    });

    it('should render title', () => {
        fixture.componentRef.setInput('title', 'Warning!');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Warning!');
    });
});
