'use client';
import { useEffect, useRef } from 'react';
import { v4 as uuid } from 'uuid';
import { useTimerStore } from '@/store/useTimerStore';
import { db } from '@/lib/db';
import { TimerRing } from '@/components/timer/TimerRing';

export default function TimerPage() {
  const {
    running, mode, elapsedSec, pomodoroWorkMin, isBreak, subject,
    start, pause, reset, tick, setMode, setSubject,
  } = useTimerStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const targetSec = mode === 'pomodoro' ? pomodoroWorkMin * 60 : 0;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => tick(), 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, tick]);

  const saveSession = async () => {
    if (elapsedSec < 10) return;
    await db.sessions.add({
      id: uuid(),
      startedAt: Date.now() - elapsedSec * 1000,
      endedAt: Date.now(),
      durationSec: elapsedSec,
      mode,
      subject: subject || undefined,
    });
  };

  useEffect(() => {
    if (mode === 'pomodoro' && targetSec > 0 && elapsedSec >= targetSec && running) {
      saveSession();
      if ('vibrate' in navigator) navigator.vibrate(200);
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsedSec, targetSec, mode, running]);

  const handlePause = async () => {
    pause();
    await saveSession();
  };

  const handleReset = async () => {
    if (elapsedSec >= 10) await saveSession();
    reset();
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0] p-6 pb-24">
      <h1 className="text-2xl font-semibold text-slate-700 mb-6">Timer</h1>

      <div className="flex gap-2 mb-6">
        {(['pomodoro', 'stopwatch'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-2 rounded-full text-sm capitalize ${
              mode === m
                ? 'bg-[#4F8A8B] text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject (e.g. Math)"
        className="w-full mb-6 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#4F8A8B]/40"
      />

      <div className="flex justify-center my-8">
        <TimerRing
          elapsedSec={elapsedSec}
          totalSec={targetSec || 60 * 60 * 24}
          label={mode === 'pomodoro' ? (isBreak ? 'Break' : 'Focus') : 'Stopwatch'}
        />
      </div>

      <div className="flex gap-3 justify-center">
        {!running ? (
          <button
            onClick={start}
            className="px-8 py-3 rounded-xl bg-[#4F8A8B] text-white font-medium active:scale-95 transition"
          >
            Start
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="px-8 py-3 rounded-xl bg-amber-500 text-white font-medium active:scale-95 transition"
          >
            Pause & Save
          </button>
        )}
        <button
          onClick={handleReset}
          className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-600 active:scale-95 transition"
        >
          Reset
        </button>
      </div>

      <p className="text-center text-xs text-slate-400 mt-6">
        Session ≥ 10s হলে সেভ হবে
      </p>
    </main>
  );
}
