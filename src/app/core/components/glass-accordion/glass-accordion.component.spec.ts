import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassAccordionComponent } from './glass-accordion.component';

describe('GlassAccordionComponent', () => {
    let component: GlassAccordionComponent;
    let fixture: ComponentFixture<GlassAccordionComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassAccordionComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassAccordionComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render title', () => {
        fixture.componentRef.setInput('title', 'FAQ Section');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('FAQ Section');
    });

    it('should toggle open state', () => {
        expect(component.isOpen()).toBe(false);
        component.toggleOpen();
        expect(component.isOpen()).toBe(true);
        component.toggleOpen();
        expect(component.isOpen()).toBe(false);
    });
});
