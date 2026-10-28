import { Directive, Input, HostBinding } from '@angular/core';

@Directive({
  selector: '[appOverdue]',
  standalone: true,
})
export class OverdueDirective {
  @Input() dueDate: string | Date | null | undefined;
  @Input() done = false;

  @HostBinding('class')
  get hostClasses(): string {
    if (!this.dueDate || this.done) {
      return '';
    }

    const deadline = new Date(this.dueDate);

    if (Number.isNaN(deadline.getTime())) {
      return '';
    }

    const today = new Date();

    deadline.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (deadline < today) {
      return 'border-red-500 bg-red-50';
    }

    return '';
  }
}
