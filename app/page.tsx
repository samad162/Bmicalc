import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
      <section className="learning-card text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-grape">Tiny-to-Tech Academy</p>
        <h1 className="text-5xl font-black tracking-tight md:text-7xl">Learn code like play, then write it like a pro.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
          Python, Java, OOP, and algorithms taught through toddler-simple animations, logic blocks, and real syntax.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link className="focus-ring rounded-full bg-ink px-7 py-4 font-bold text-white shadow-xl" href="/dashboard">Open dashboard</Link>
          <Link className="focus-ring rounded-full border border-slate-200 bg-white px-7 py-4 font-bold" href="/lesson/bubble-sort">Try Bubble Sort</Link>
        </div>
      </section>
    </main>
  );
}
