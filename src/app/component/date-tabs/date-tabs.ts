import { Component, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule, MatTabChangeEvent } from '@angular/material/tabs';
import { isSameDay } from 'date-fns';
import { DateStateService } from '../../services/date-state';

@Component({
  selector: 'app-date-tabs',
  standalone: true,
  imports: [CommonModule, MatTabsModule],
  templateUrl: './date-tabs.html',
  styleUrls: ['./date-tabs.css']
})
export class DateTabs {
  selectedTabIndex = computed(() => {
    const selected = this.dateService.selectedDate();
    const dates = this.dateService.weekDates();
    return dates.findIndex(d => isSameDay(d, selected));
  });

  constructor(public dateService: DateStateService) {}

  onTabChange(event: MatTabChangeEvent) {
    const index = event.index;
    const dateToSelect = this.dateService.weekDates()[index];
    this.dateService.selectDate(dateToSelect);
  }

  isToday(date: Date): boolean {
    return isSameDay(date, new Date()); 
  }
}