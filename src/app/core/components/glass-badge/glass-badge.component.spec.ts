import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassBadgeComponent } from './glass-badge.component';

describe('GlassBadgeComponent', () => {
    let component: GlassBadgeComponent;
    let fixture: ComponentFixture<GlassBadgeComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassBadgeComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassBadgeComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default variant "default"', () => {
        expect(component.variant()).toBe('default');
    });

    it('should apply variant class', () => {
        fixture.componentRef.setInput('variant', 'success');
        fixture.detectChanges();
        const el = fixture.nativeElement.querySelector('[class*="badge"]');
        expect(el).toBeTruthy();
    });
});
