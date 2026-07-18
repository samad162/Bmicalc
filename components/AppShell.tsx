import Link from 'next/link';
import { Code2, Map } from 'lucide-react';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen px-4 py-6 md:px-8">
      <nav className="mx-auto mb-8 flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-5 py-3 shadow-lg backdrop-blur">
        <Link href="/dashboard" className="flex items-center gap-2 text-lg font-black"><span className="grid size-10 place-items-center rounded-full bg-ink text-white">T</span>Tiny-to-Tech</Link>
        <div className="flex gap-2 text-sm font-bold">
          <Link className="rounded-full px-4 py-2 hover:bg-cyan-100" href="/dashboard"><Map className="mr-1 inline size-4"/>Map</Link>
          <Link className="rounded-full px-4 py-2 hover:bg-purple-100" href="/project-sandbox"><Code2 className="mr-1 inline size-4"/>Sandbox</Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
