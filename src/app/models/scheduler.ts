export interface Scheduler {
  id: number;
  title: string;
  startTime: string;
  endTime: string;
  venueIds: string[];
  color?: string;
}