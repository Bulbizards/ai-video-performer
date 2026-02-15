import { TestBed } from '@angular/core/testing';
import { GlassToastService } from './glass-toast.service';

describe('GlassToastService', () => {
    let service: GlassToastService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(GlassToastService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should add a toast', () => {
        service.show('Test message');
        expect(service.toasts().length).toBe(1);
        expect(service.toasts()[0].message).toBe('Test message');
    });

    it('should add toast with type and duration', () => {
        service.show('Error!', 'error', 5000);
        const toast = service.toasts()[0];
        expect(toast.type).toBe('error');
        expect(toast.duration).toBe(5000);
    });

    it('should dismiss a toast', () => {
        service.show('Test', 'info', 0);
        const id = service.toasts()[0].id;
        service.dismiss(id);
        expect(service.toasts().length).toBe(0);
    });

    it('should support multiple toasts', () => {
        service.show('Toast 1', 'info', 0);
        service.show('Toast 2', 'success', 0);
        service.show('Toast 3', 'warning', 0);
        expect(service.toasts().length).toBe(3);
    });
});
