import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlassTableComponent, TableColumn } from './glass-table.component';

describe('GlassTableComponent', () => {
    let component: GlassTableComponent;
    let fixture: ComponentFixture<GlassTableComponent>;

    const testColumns: TableColumn[] = [
        { key: 'name', label: 'Name' },
        { key: 'role', label: 'Role' },
    ];

    const testData = [
        { name: 'Alice', role: 'Engineer' },
        { name: 'Bob', role: 'Designer' },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [GlassTableComponent]
        }).compileComponents();
        fixture = TestBed.createComponent(GlassTableComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('columns', testColumns);
        fixture.componentRef.setInput('data', testData);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render table headers', () => {
        const headers = fixture.nativeElement.querySelectorAll('th');
        expect(headers.length).toBe(2);
        expect(headers[0].textContent.trim()).toBe('Name');
        expect(headers[1].textContent.trim()).toBe('Role');
    });

    it('should render table rows', () => {
        const rows = fixture.nativeElement.querySelectorAll('tbody tr');
        expect(rows.length).toBe(2);
    });

    it('should show empty state when no data', () => {
        fixture.componentRef.setInput('data', []);
        fixture.detectChanges();
        expect(fixture.nativeElement.textContent).toContain('No data available');
    });

    it('should be striped by default', () => {
        expect(component.striped()).toBe(true);
    });
});
