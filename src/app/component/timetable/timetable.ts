import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  addMinutes, 
  differenceInMinutes, 
  format, 
  isSameDay, 
  setHours, 
  setMinutes, 
  startOfDay 
} from 'date-fns';
import { SchedulerService } from '../../services/scheduler';
import { DateStateService } from '../../services/date-state';
import { Scheduler } from '../../models/scheduler';

@Component({
  selector: 'app-timetable',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timetable.html',
  styleUrls: ['./timetable.css']
})
export class Timetable {
  schedulerService = inject(SchedulerService);
  dateService = inject(DateStateService);

  readonly START_HOUR = 0;
  readonly END_HOUR = 24;
  readonly SLOT_DURATION = 15;
  readonly SLOT_HEIGHT = 60;
  readonly slotHeight = 60;

  timeSlots = computed(() => {
    const slots = [];
    const totalMinutes = (this.END_HOUR - this.START_HOUR) * 60;
    const steps = totalMinutes / this.SLOT_DURATION;
    
    let current = setMinutes(setHours(new Date(), this.START_HOUR), 0);

    for (let i = 0; i <= steps; i++) {
      slots.push(format(current, 'hh:mm a'));
      current = addMinutes(current, this.SLOT_DURATION);
    }
    return slots;
  });

  getEventsForVenue(venueId: string): Scheduler[] {
    const selectedDate = this.dateService.selectedDate();
    
    return this.schedulerService.events().filter(event => {
      const eventDate = new Date(event.startTime);
      const isCorrectDay = isSameDay(eventDate, selectedDate);
      const isCorrectVenue = event.venueIds.includes(venueId);
      return isCorrectDay && isCorrectVenue;
    });
  }

  getEventStyle(event: Scheduler) {
    const start = new Date(event.startTime);
    const end = new Date(event.endTime);

    const gridStart = setMinutes(setHours(startOfDay(start), this.START_HOUR), 0);

    const minutesFromStart = differenceInMinutes(start, gridStart);
    const durationMinutes = differenceInMinutes(end, start);

    const top = (minutesFromStart / this.SLOT_DURATION) * this.SLOT_HEIGHT;
    const height = (durationMinutes / this.SLOT_DURATION) * this.SLOT_HEIGHT;

    return {
      'top.px': top,
      'height.px': height,
      'background-color': event.color || '#D1E8FF'
    };
  }
}