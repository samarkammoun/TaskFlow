import { Directive, ElementRef, Input, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true,
})
export class TooltipDirective {
  @Input() appTooltip = '';

  private tooltipElement: HTMLElement | null = null;

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (!this.appTooltip || this.tooltipElement) {
      return;
    }

    const tooltip = this.renderer.createElement('span');

    this.renderer.setProperty(tooltip, 'textContent', this.appTooltip);

    this.renderer.addClass(tooltip, 'absolute');
    this.renderer.addClass(tooltip, 'left-0');
    this.renderer.addClass(tooltip, 'top-full');
    this.renderer.addClass(tooltip, 'z-50');
    this.renderer.addClass(tooltip, 'mt-1');
    this.renderer.addClass(tooltip, 'rounded');
    this.renderer.addClass(tooltip, 'bg-gray-800');
    this.renderer.addClass(tooltip, 'px-2');
    this.renderer.addClass(tooltip, 'py-1');
    this.renderer.addClass(tooltip, 'text-xs');
    this.renderer.addClass(tooltip, 'text-white');
    this.renderer.addClass(tooltip, 'shadow');

    this.renderer.appendChild(this.elementRef.nativeElement, tooltip);

    this.tooltipElement = tooltip;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.tooltipElement) {
      this.renderer.removeChild(this.elementRef.nativeElement, this.tooltipElement);

      this.tooltipElement = null;
    }
  }
}
