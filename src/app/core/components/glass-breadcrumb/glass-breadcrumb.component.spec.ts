import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassBreadcrumbComponent } from './glass-breadcrumb.component';
import { RouterModule } from '@angular/router';

describe('GlassBreadcrumbComponent', () => {
    let component: GlassBreadcrumbComponent;
    let fixture: ComponentFixture<GlassBreadcrumbComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassBreadcrumbComponent, RouterModule.forRoot([])]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassBreadcrumbComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render breadcrumb items', () => {
        fixture.componentRef.setInput('items', [
            { label: 'Home', link: '/' },
            { label: 'Components' },
        ]);
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        expect(el.textContent).toContain('Home');
        expect(el.textContent).toContain('Components');
    });
});
