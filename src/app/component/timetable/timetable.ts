import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  addMinutes, 
  differenceInMinutes, 
  format, 
  isSameDay, 
  setHours, 
  setMinutes, 
  startOfDay,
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

  todaysEvents = computed(() => {
    const selectedDate = this.dateService.selectedDate();
    return this.schedulerService.events().filter(event => 
      isSameDay(new Date(event.startTime), selectedDate)
    );
  });

  timeSlots = computed(() => {
    const slots = [];
    const totalMinutes = (this.END_HOUR - this.START_HOUR) * 60;
    const steps = totalMinutes / this.SLOT_DURATION;

    let current = setMinutes(setHours(startOfDay(new Date()), this.START_HOUR), 0);

    for (let i = 0; i < steps; i++) {
      slots.push(format(current, 'hh:mm a'));
      current = addMinutes(current, this.SLOT_DURATION);
    }
    return slots;
  });

  getEventsForVenue(venueId: string): Scheduler[] {
    return this.todaysEvents().filter(event => 
      event.venueIds.includes(venueId)
    );
  }

  getEventStyle(event: Scheduler) {
    const start = new Date(event.startTime);
    const end = new Date(event.endTime);
    const gridStart = startOfDay(start);

    const minutesFromStart = differenceInMinutes(start, gridStart);
    const durationMinutes = differenceInMinutes(end, start);

    const top = (minutesFromStart / this.SLOT_DURATION) * this.SLOT_HEIGHT;
    const height = (durationMinutes / this.SLOT_DURATION) * this.SLOT_HEIGHT;

    const allVenueIds = this.schedulerService.venues().map(v => v.id);
    
    const occupiedIndices = event.venueIds
      .map(id => allVenueIds.indexOf(id))
      .filter(index => index !== -1)
      .sort((a, b) => a - b);

    const firstIndex = occupiedIndices[0];
    const lastIndex = occupiedIndices[occupiedIndices.length - 1];
    const span = lastIndex - firstIndex + 1;

    const widthPercent = span * 100;
    
    return {
      'top.px': top,
      'height.px': height,
      'width.%': widthPercent,
      'left.%': 0,
      'z-index': span > 1 ? 10 : 5,
      'background-color': event.color || '#D1E8FF'
    };
  }

  isFirstVenueForEvent(event: Scheduler, currentVenueId: string): boolean {
    const allVenues = this.schedulerService.venues().map(v => v.id);
    const sortedEventVenues = [...event.venueIds].sort((a, b) => 
      allVenues.indexOf(a) - allVenues.indexOf(b)
    );
    return sortedEventVenues[0] === currentVenueId;
  }
}