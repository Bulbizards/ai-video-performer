import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { GlassTextareaComponent } from './glass-textarea.component';

describe('GlassTextareaComponent', () => {
    let component: GlassTextareaComponent;
    let fixture: ComponentFixture<GlassTextareaComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassTextareaComponent, FormsModule]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassTextareaComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render label', () => {
        fixture.componentRef.setInput('label', 'Description');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('Description');
    });

    it('should implement writeValue', () => {
        component.writeValue('Hello World');
        expect(component.value).toBe('Hello World');
    });

    it('should have a textarea element', () => {
        const el = fixture.nativeElement as HTMLElement;
        expect(el.querySelector('textarea')).toBeTruthy();
    });

    it('should have default rows of 4', () => {
        expect(component.rows()).toBe(4);
    });
});
