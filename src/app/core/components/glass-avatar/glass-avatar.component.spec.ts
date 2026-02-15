import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassAvatarComponent } from './glass-avatar.component';

describe('GlassAvatarComponent', () => {
    let component: GlassAvatarComponent;
    let fixture: ComponentFixture<GlassAvatarComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassAvatarComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassAvatarComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render initials', () => {
        fixture.componentRef.setInput('initials', 'TD');
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('TD');
    });

    it('should have default size "md"', () => {
        expect(component.size()).toBe('md');
    });

    it('should apply size class', () => {
        fixture.componentRef.setInput('size', 'lg');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.avatar-lg')).toBeTruthy();
    });

    it('should render status dot when status set', () => {
        fixture.componentRef.setInput('status', 'online');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.status-dot')).toBeTruthy();
    });
});
