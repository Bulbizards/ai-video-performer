import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassCardComponent } from './glass-card.component';

describe('GlassCardComponent', () => {
  let component: GlassCardComponent;
  let fixture: ComponentFixture<GlassCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlassCardComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(GlassCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title', () => {
    fixture.componentRef.setInput('title', 'Test Card');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Test Card');
  });

  it('should render subtitle', () => {
    fixture.componentRef.setInput('title', 'Title');
    fixture.componentRef.setInput('subtitle', 'Subtitle Text');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Subtitle Text');
  });

  it('should render icon', () => {
    fixture.componentRef.setInput('icon', '🔮');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('🔮');
  });

  it('should render 4-layer glass structure', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.glass-filter')).toBeTruthy();
    expect(el.querySelector('.glass-overlay')).toBeTruthy();
    expect(el.querySelector('.glass-specular')).toBeTruthy();
    expect(el.querySelector('.glass-content')).toBeTruthy();
  });
});
