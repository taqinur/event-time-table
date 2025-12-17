import { Injectable, signal, computed } from '@angular/core';
import { addDays, startOfWeek, startOfYear } from 'date-fns';

@Injectable({ providedIn: 'root' })

export class DateStateService {
  private selectedDateSignal = signal<Date>(new Date());
  selectedDate = this.selectedDateSignal.asReadonly();

  readonly weekDates = computed(() => {
    const start = startOfYear(new Date());
    return Array.from({ length: 1000 }, (_, i) => addDays(start, i));
  });

  selectDate(date: Date) {
    this.selectedDateSignal.set(date);
  }
}