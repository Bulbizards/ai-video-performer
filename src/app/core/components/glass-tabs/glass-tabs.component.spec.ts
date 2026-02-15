import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { GlassTabsComponent, GlassTabComponent } from './glass-tabs.component';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

@Component({
    template: `
    <app-glass-tabs>
      <app-glass-tab label="Tab 1">Content 1</app-glass-tab>
      <app-glass-tab label="Tab 2">Content 2</app-glass-tab>
    </app-glass-tabs>
  `,
    imports: [GlassTabsComponent, GlassTabComponent],
    standalone: true
})
class TestHostComponent { }

describe('GlassTabsComponent', () => {
    let fixture: ComponentFixture<TestHostComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TestHostComponent, GlassTabsComponent, GlassTabComponent, NoopAnimationsModule]
        }).compileComponents();

        fixture = TestBed.createComponent(TestHostComponent);
        fixture.detectChanges();
    });

    it('should create', () => {
        const tabs = fixture.debugElement.query(By.directive(GlassTabsComponent));
        expect(tabs).toBeTruthy();
    });

    it('should render tab labels', () => {
        const labels = fixture.nativeElement.querySelectorAll('.tab-label');
        expect(labels.length).toBe(2);
        expect(labels[0].textContent).toContain('Tab 1');
        expect(labels[1].textContent).toContain('Tab 2');
    });

    it('should switch content on click', () => {
        const buttons = fixture.nativeElement.querySelectorAll('.tab-label');

        // Initial state: Tab 1 active
        expect(fixture.nativeElement.textContent).toContain('Content 1');
        // Content 2 might be in DOM but hidden via CSS, let's check class if possible or implementation details
        // The implementation uses [class.active] on tab-panel which sets display: block/none

        // Click Tab 2
        buttons[1].click();
        fixture.detectChanges();

        // Now internal state should update (we can't easily check visibility in unit tests without extensive styling checks, 
        // but we can check the component state/classes if we access the debug element)
        const tabsComponent = fixture.debugElement.query(By.directive(GlassTabsComponent)).componentInstance;
        expect(tabsComponent.activeIndex()).toBe(1);
    });
});
