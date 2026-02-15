import { Injectable, signal, computed } from '@angular/core';

export interface ToastMessage {
    id: number;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    duration: number;
}

@Injectable({ providedIn: 'root' })
export class GlassToastService {
    private nextId = 0;
    private _toasts = signal<ToastMessage[]>([]);
    toasts = computed(() => this._toasts());

    show(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info', duration = 4000) {
        const id = this.nextId++;
        const toast: ToastMessage = { id, message, type, duration };
        this._toasts.update(t => [...t, toast]);
        if (duration > 0) {
            setTimeout(() => this.dismiss(id), duration);
        }
    }

    info(message: string, duration?: number) { this.show(message, 'info', duration); }
    success(message: string, duration?: number) { this.show(message, 'success', duration); }
    warning(message: string, duration?: number) { this.show(message, 'warning', duration); }
    error(message: string, duration?: number) { this.show(message, 'error', duration); }

    dismiss(id: number) {
        this._toasts.update(t => t.filter(x => x.id !== id));
    }
}
