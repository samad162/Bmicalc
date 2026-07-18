import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { demoUser, lessons } from '@/lib/content/lessons';
import { Lock, Star } from 'lucide-react';

export default function Dashboard() {
  return (
    <AppShell>
      <main className="mx-auto max-w-7xl">
        <section className="learning-card mb-8 grid gap-6 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="font-bold uppercase tracking-[0.3em] text-grape">The Map</p>
            <h1 className="mt-2 text-4xl font-black md:text-6xl">Welcome back, {demoUser.name}.</h1>
            <p className="mt-4 text-slate-600">Follow the glowing path: analogy → logic blocks → Python and Java syntax.</p>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-white">
            <div className="flex items-center justify-between"><span>Level {demoUser.level}</span><Star className="text-mango"/></div>
            <div className="mt-5 h-4 rounded-full bg-white/20"><div className="h-4 w-2/5 rounded-full bg-gradient-to-r from-lagoon to-mango" /></div>
            <p className="mt-3 text-sm text-white/75">{demoUser.xp} XP earned</p>
          </div>
        </section>
        <section className="grid gap-5 md:grid-cols-4">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={lesson.status === 'locked' ? '#' : `/lesson/${lesson.id}`} className={`learning-card relative min-h-64 transition hover:-translate-y-1 ${lesson.status === 'locked' ? 'opacity-60' : ''}`}>
              <div className="absolute right-5 top-5 rounded-full bg-slate-100 p-3">{lesson.status === 'locked' ? <Lock/> : <Star className="text-mango"/>}</div>
              <p className="text-sm font-black text-grape">{lesson.track} · Level {lesson.order}</p>
              <h2 className="mt-8 text-2xl font-black">{lesson.title}</h2>
              <p className="mt-4 text-sm text-slate-600">Earn {lesson.xp} XP by completing the toddler analogy, logic blocks, syntax, and quiz.</p>
            </Link>
          ))}
        </section>
      </main>
    </AppShell>
  );
}
