'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/timer', label: 'Timer', icon: '⏱️' },
  { href: '/tasks', label: 'Tasks', icon: '✅' },
  { href: '/notes', label: 'Notes', icon: '📝' },
  { href: '/flashcards', label: 'Cards', icon: '🃏' },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around py-2 z-50">
      {items.map((it) => {
        const active = path === it.href || (it.href !== '/' && path.startsWith(it.href));
        return (
          <Link
            key={it.href}
            href={it.href}
            className={`flex flex-col items-center text-xs px-2 py-1 ${
              active ? 'text-[#4F8A8B]' : 'text-slate-400'
            }`}
          >
            <span className="text-lg leading-none">{it.icon}</span>
            <span>{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
