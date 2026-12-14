export type ActId = "nt" | "at" | "sabedoria";

export interface BiblicalAct {
  id: ActId;
  number: 1 | 2 | 3;
  title: string;
  subtitle: string;
  description: string;
  startDay: number;
  endDay: number;
  totalChapters: number;
  period: string;
}

export interface ChapterSegment {
  book: string;
  from: number;
  to: number;
}

export interface ReadingDay {
  day: number;
  isoDate: string;
  dateLabel: string;
  month: number;
  act: ActId;
  segments: ChapterSegment[];
  reference: string;
  chapterCount: number;
  minutes: number;
  theme: string;
}

export interface UserProgress {
  completed: number[];
}

export interface ProgressStats {
  completedCount: number;
  percent: number;
  streak: number;
  byAct: Record<ActId, { done: number; total: number; percent: number }>;
}
