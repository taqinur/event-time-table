import { Component, computed } from '@angular/core';
import { DateTabs } from "../../component/date-tabs/date-tabs";
import { DateStateService } from '../../services/date-state';
import { Timetable } from "../../component/timetable/timetable";

@Component({
  selector: 'app-home',
  imports: [DateTabs, Timetable],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public dateService: DateStateService) {}

  events = computed(() => {
    const activeDate = this.dateService.selectedDate();
    return []; 
  });
}
