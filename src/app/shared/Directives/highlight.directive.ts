import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]', // permet d'utiliser comme attribu html
  standalone: true,
})
export class HighlightDirective {
  @Input() appHighlight = '#fef8c3';

  private originalColor = '';

  constructor(
    private elementRef: ElementRef, // donne accés à l'élément auquel la directive est appliquée
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.elementRef.nativeElement, 'background-color', this.appHighlight);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.elementRef.nativeElement, 'background-color');
  }
}
