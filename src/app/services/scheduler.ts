import { Injectable, signal, effect } from '@angular/core';
import initialData from '../../assets/data/data.json';
import { Venue } from '../models/venue';
import { Scheduler } from '../models/scheduler';

@Injectable({ providedIn: 'root' })
export class SchedulerService {
  private readonly STORAGE_KEY = 'scheduler_data';

  venues = signal<Venue[]>([]);
  events = signal<Scheduler[]>([]);

  constructor() {
    this.initData();
  }

  private initData() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    
    if (stored) {
      const parsed = JSON.parse(stored);
      this.venues.set(parsed.venues);
      this.events.set(parsed.events);
    } else {
      this.venues.set(initialData.venues);
      this.events.set(initialData.events);
      this.persist();
    }
  }

  private persist() {
    const data = {
      venues: this.venues(),
      events: this.events()
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  }

  getEventsForDate(date: Date): Scheduler[] {
    const dateStr = date.toISOString().split('T')[0];
    return this.events().filter(e => e.startTime.startsWith(dateStr));
  }
}