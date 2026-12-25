'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TimerState } from '@/types';

interface TimerStore extends TimerState {
  start: () => void;
  pause: () => void;
  reset: () => void;
  tick: () => void;
  setMode: (m: 'pomodoro' | 'stopwatch') => void;
  setSubject: (s: string) => void;
}

const initial: TimerState = {
  running: false,
  mode: 'pomodoro',
  startedAt: null,
  elapsedSec: 0,
  pomodoroWorkMin: 25,
  pomodoroBreakMin: 5,
  isBreak: false,
  subject: '',
};

export const useTimerStore = create<TimerStore>()(
  persist(
    (set, get) => ({
      ...initial,
      start: () => set({ running: true, startedAt: get().startedAt ?? Date.now() }),
      pause: () => set({ running: false }),
      reset: () => set({ running: false, startedAt: null, elapsedSec: 0, isBreak: false }),
      tick: () => set((s) => (s.running ? { elapsedSec: s.elapsedSec + 1 } : s)),
      setMode: (mode) => set({ mode, elapsedSec: 0, running: false, startedAt: null }),
      setSubject: (subject) => set({ subject }),
    }),
    { name: 'timer-store' }
  )
);
