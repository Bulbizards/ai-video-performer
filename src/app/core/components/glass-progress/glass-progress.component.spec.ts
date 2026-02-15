import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassProgressComponent } from './glass-progress.component';

describe('GlassProgressComponent', () => {
    let component: GlassProgressComponent;
    let fixture: ComponentFixture<GlassProgressComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassProgressComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassProgressComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have default value 0', () => {
        expect(component.value()).toBe(0);
    });

    it('should render progress bar', () => {
        fixture.componentRef.setInput('value', 75);
        fixture.detectChanges();
        const bar = fixture.nativeElement.querySelector('.fill');
        expect(bar).toBeTruthy();
    });
});
