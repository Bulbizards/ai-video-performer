import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { GlassInputComponent } from './glass-input.component';
import { vi } from 'vitest';

describe('GlassInputComponent', () => {
  let component: GlassInputComponent;
  let fixture: ComponentFixture<GlassInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlassInputComponent, FormsModule]
    }).compileComponents();
    fixture = TestBed.createComponent(GlassInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render label', () => {
    fixture.componentRef.setInput('label', 'Email');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Email');
  });

  it('should have default type "text"', () => {
    expect(component.type()).toBe('text');
  });

  it('should implement ControlValueAccessor — writeValue', () => {
    component.writeValue('test@example.com');
    expect(component.value).toBe('test@example.com');
  });

  it('should implement ControlValueAccessor — registerOnChange', fakeAsync(() => {
    const spy = vi.fn();
    component.registerOnChange(spy);

    // Simulate input event
    const input = fixture.nativeElement.querySelector('input');
    input.value = 'new value';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    tick();

    expect(spy).toHaveBeenCalledWith('new value');
  }));

  it('should render glass layers', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.glass-overlay')).toBeTruthy();
    expect(el.querySelector('.glass-specular')).toBeTruthy();
  });
});
