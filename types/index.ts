export interface StudySession {
  id: string;
  startedAt: number;
  endedAt: number;
  durationSec: number;
  mode: 'pomodoro' | 'stopwatch';
  subject?: string;
}

export interface Task {
  id: string;
  title: string;
  subject?: string;
  done: boolean;
  dueDate?: string;
  createdAt: number;
  completedAt?: number;
}

export interface Note {
  id: string;
  subject: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

export interface Deck {
  id: string;
  name: string;
  subject?: string;
  createdAt: number;
}

export interface Flashcard {
  id: string;
  deckId: string;
  front: string;
  back: string;
  ease: number;
  interval: number;
  repetitions: number;
  dueDate: string;
  lastReviewed?: string;
}

export interface TimerState {
  running: boolean;
  mode: 'pomodoro' | 'stopwatch';
  startedAt: number | null;
  elapsedSec: number;
  pomodoroWorkMin: number;
  pomodoroBreakMin: number;
  isBreak: boolean;
  subject: string;
}
