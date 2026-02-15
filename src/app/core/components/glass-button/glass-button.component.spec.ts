import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassButtonComponent } from './glass-button.component';
import { vi } from 'vitest';

describe('GlassButtonComponent', () => {
  let component: GlassButtonComponent;
  let fixture: ComponentFixture<GlassButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlassButtonComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(GlassButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default variant "default"', () => {
    expect(component.variant()).toBe('default');
  });

  it('should have default size "md"', () => {
    expect(component.size()).toBe('md');
  });

  it('should render glass layers', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.glass-overlay')).toBeTruthy();
    expect(el.querySelector('.glass-specular')).toBeTruthy();
  });

  it('should emit action on click', () => {
    const spy = vi.fn();
    component.action.subscribe(spy);

    // Trigger click on the button element
    const btn = fixture.nativeElement.querySelector('button');
    btn.click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalled();
  });

  it('should apply ghost class for ghost variant', () => {
    fixture.componentRef.setInput('variant', 'ghost');
    fixture.detectChanges();
    expect(component.containerClass()).toBe('ghost-container');
  });
});
