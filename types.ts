
export enum TimeTheme {
  MORNING = 'morning',
  AFTERNOON = 'afternoon',
  EVENING = 'evening',
  NIGHT = 'night'
}

export interface Course {
  id: number;
  icon: string;
  title: string;
  details: string;
  duration: string;
  color: string;
}

export interface Stat {
  label: string;
  target: number;
  suffix: string;
}
