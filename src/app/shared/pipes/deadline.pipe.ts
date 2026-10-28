import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'deadline',
  standalone: true,
})
export class DeadlinePipe implements PipeTransform {
  transform(value: string | Date | null | undefined): string {
    if (value == null || value === '') {
      return 'Pas d’échéance';
    }

    const deadline = new Date(value);

    if (Number.isNaN(deadline.getTime())) {
      return 'Pas d’échéance';
    }

    const today = new Date();

    // Comparer les dates calendaires, sans tenir compte des heures.
    const deadlineDay = Date.UTC(deadline.getFullYear(), deadline.getMonth(), deadline.getDate());

    const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

    const diff = Math.round((deadlineDay - todayDay) / (1000 * 60 * 60 * 24));

    if (diff === 0) {
      return "Aujourd'hui";
    }

    if (diff === 1) {
      return 'Demain';
    }

    if (diff > 1) {
      return `Dans ${diff} jours`;
    }

    const late = Math.abs(diff);

    return late === 1 ? 'En retard de 1 jour' : `En retard de ${late} jours`;
  }
}
