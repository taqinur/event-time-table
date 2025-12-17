import { Component, computed } from '@angular/core';
import { DateTabs } from "../../date-tabs/date-tabs";
import { DateStateService } from '../../services/date-state';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [DateTabs, DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public dateService: DateStateService) {}

  events = computed(() => {
    const activeDate = this.dateService.selectedDate();
    // return this.eventService.getEventsByDate(activeDate);
    return []; 
  });
}
