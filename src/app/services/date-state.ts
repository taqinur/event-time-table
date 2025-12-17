import { Injectable, signal, computed } from '@angular/core';
import { addDays, startOfWeek } from 'date-fns';

@Injectable({ providedIn: 'root' })

export class DateStateService {
  private selectedDateSignal = signal<Date>(new Date());
  selectedDate = this.selectedDateSignal.asReadonly();

  readonly weekDates = computed(() => {
    const start = startOfWeek(new Date(), { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  });

  selectDate(date: Date) {
    this.selectedDateSignal.set(date);
  }
}