import { Injectable, signal } from '@angular/core';
import initialData from '../../assets/data/data.json';
import { Venue } from '../models/venue';
import { Scheduler } from '../models/scheduler';

@Injectable({ 
  providedIn: 'root' 
})

export class SchedulerService {
  venues = signal<Venue[]>([]);
  events = signal<Scheduler[]>([]);

  constructor() {
    this.initData();
  }

  private initData() {
    this.venues.set(initialData.venues);
    this.events.set(initialData.events);

  }

  getEventsForDate(date: Date): Scheduler[] {
    const dateStr = date.toISOString().split('T')[0];
    return this.events().filter(e => e.startTime.startsWith(dateStr));
  }
}