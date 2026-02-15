import { Directive, input, ElementRef, HostListener, Renderer2, OnDestroy } from '@angular/core';

@Directive({
    selector: '[glassTooltip]',
    standalone: true
})
export class GlassTooltipDirective implements OnDestroy {
    glassTooltip = input<string>('');
    tooltipPosition = input<'top' | 'bottom' | 'left' | 'right'>('top');

    private tooltipEl: HTMLElement | null = null;

    constructor(private el: ElementRef, private renderer: Renderer2) { }

    @HostListener('mouseenter')
    onMouseEnter() {
        if (!this.glassTooltip()) return;
        this.show();
    }

    @HostListener('mouseleave')
    onMouseLeave() {
        this.hide();
    }

    private show() {
        if (this.tooltipEl) return;

        this.tooltipEl = this.renderer.createElement('div');
        this.renderer.addClass(this.tooltipEl, 'glass-tooltip');
        this.renderer.addClass(this.tooltipEl, `tooltip-${this.tooltipPosition()}`);

        const text = this.renderer.createText(this.glassTooltip());
        this.renderer.appendChild(this.tooltipEl, text);
        this.renderer.appendChild(document.body, this.tooltipEl);

        const hostRect = this.el.nativeElement.getBoundingClientRect();
        const tooltipRect = this.tooltipEl!.getBoundingClientRect();
        let top = 0, left = 0;

        switch (this.tooltipPosition()) {
            case 'top':
                top = hostRect.top - tooltipRect.height - 8;
                left = hostRect.left + (hostRect.width - tooltipRect.width) / 2;
                break;
            case 'bottom':
                top = hostRect.bottom + 8;
                left = hostRect.left + (hostRect.width - tooltipRect.width) / 2;
                break;
            case 'left':
                top = hostRect.top + (hostRect.height - tooltipRect.height) / 2;
                left = hostRect.left - tooltipRect.width - 8;
                break;
            case 'right':
                top = hostRect.top + (hostRect.height - tooltipRect.height) / 2;
                left = hostRect.right + 8;
                break;
        }

        this.renderer.setStyle(this.tooltipEl, 'top', `${top}px`);
        this.renderer.setStyle(this.tooltipEl, 'left', `${left}px`);
    }

    private hide() {
        if (this.tooltipEl) {
            this.renderer.removeChild(document.body, this.tooltipEl);
            this.tooltipEl = null;
        }
    }

    ngOnDestroy() { this.hide(); }
}
