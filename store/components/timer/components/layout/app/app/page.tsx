'use client';
import { useEffect, useState } from 'react';
import { db } from '@/lib/db';
import { todayKey, formatDuration } from '@/lib/date';
import Link from 'next/link';

export default function Home() {
  const [todaySec, setTodaySec] = useState(0);

  useEffect(() => {
    (async () => {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const sessions = await db.sessions
        .where('startedAt')
        .aboveOrEqual(start.getTime())
        .toArray();
      setTodaySec(sessions.reduce((a, s) => a + s.durationSec, 0));
    })();
  }, []);

  return (
    <main className="min-h-screen p-6 pb-24">
      <h1 className="text-2xl font-semibold mb-2">আজকের পড়া</h1>
      <p className="text-sm text-slate-500 mb-6">{todayKey()}</p>

      <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
        <p className="text-sm text-slate-500">আজ মোট</p>
        <p className="text-3xl font-semibold text-[#4F8A8B] mt-1">
          {formatDuration(todaySec)}
        </p>
      </div>

      <Link
        href="/timer"
        className="block text-center bg-[#4F8A8B] text-white py-3 rounded-xl font-medium"
      >
        পড়া শুরু করো
      </Link>
    </main>
  );
}
