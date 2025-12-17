export interface Scheduler {
  id: number;
  title: string;
  startTime: string;
  endTime: string;
  venueIds: number[];
  color?: string;
}