'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';

const start = [5, 2, 8, 1, 4];
const colors = ['bg-cyan-400', 'bg-violet-500', 'bg-amber-400', 'bg-emerald-400', 'bg-rose-400'];

export function BubbleSortLesson() {
  const [blocks, setBlocks] = useState(start);
  const [cursor, setCursor] = useState(0);
  const [message, setMessage] = useState('Baby bubbles only compare two neighbors at a time. Tap compare!');
  const [progress, setProgress] = useState(false);
  const [choice, setChoice] = useState('');
  const sorted = useMemo(() => blocks.every((value, index, array) => index === 0 || array[index - 1] <= value), [blocks]);

  function compareAndSwap() {
    const next = [...blocks];
    const left = next[cursor];
    const right = next[cursor + 1];
    if (left > right) {
      [next[cursor], next[cursor + 1]] = [right, left];
      setMessage(`${left} is bigger than ${right}, so the blocks hold hands and swap places.`);
    } else {
      setMessage(`${left} and ${right} are already calm neighbors. No swap needed.`);
    }
    setBlocks(next);
    setCursor(cursor >= next.length - 2 ? 0 : cursor + 1);
  }

  async function finishQuiz(answer: string) {
    setChoice(answer);
    if (answer === 'It swaps them') {
      await fetch('/api/progress', { method: 'POST', body: JSON.stringify({ userId: 'demo-learner', lessonId: 'bubble-sort', xp: 80 }) });
      setProgress(true);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="learning-card">
        <p className="font-black uppercase tracking-[0.3em] text-grape">Step 1 · Toddler Analogy</p>
        <h1 className="mt-2 text-4xl font-black">Bubble Sort is lining up toy blocks.</h1>
        <p className="mt-4 text-slate-600">Two neighbor blocks compare sizes. If the left block is bigger, they swap so little blocks drift left and big blocks bubble right.</p>
        <div className="mt-8 flex min-h-56 items-end justify-center gap-3 rounded-[2rem] bg-gradient-to-br from-cyan-50 to-purple-50 p-5">
          {blocks.map((value, index) => (
            <motion.div layout key={`${value}-${index}`} className={`${colors[value % colors.length]} flex w-16 items-center justify-center rounded-2xl font-black text-white shadow-xl`} style={{ height: 56 + value * 18 }}>
              {value}
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button onClick={compareAndSwap} className="focus-ring rounded-full bg-ink px-6 py-3 font-bold text-white">Compare neighbors {cursor + 1} & {cursor + 2}</button>
          <button onClick={() => { setBlocks(start); setCursor(0); setProgress(false); setChoice(''); }} className="focus-ring rounded-full bg-white px-5 py-3 font-bold"><RotateCcw className="mr-2 inline size-4"/>Reset</button>
          {sorted && <span className="rounded-full bg-emerald-100 px-4 py-2 font-bold text-emerald-700">Sorted!</span>}
        </div>
        <p className="mt-4 rounded-2xl bg-white p-4 font-semibold text-slate-700">{message}</p>
      </section>

      <aside className="space-y-6">
        <section className="learning-card">
          <p className="font-black uppercase tracking-[0.25em] text-grape">Step 2 · Logic Blocks</p>
          <div className="mt-4 space-y-3 font-bold">
            <div className="rounded-2xl bg-cyan-100 p-4">Look at neighbor A and neighbor B</div>
            <div className="rounded-2xl bg-amber-100 p-4">IF A is bigger than B</div>
            <div className="rounded-2xl bg-emerald-100 p-4">THEN swap A and B</div>
          </div>
        </section>
        <section className="learning-card">
          <p className="font-black uppercase tracking-[0.25em] text-grape">Step 3 · Syntax</p>
          <pre className="mt-4 overflow-auto rounded-2xl bg-ink p-4 text-sm text-cyan-100"><code>{`# Python\nif blocks[i] > blocks[i + 1]:\n    blocks[i], blocks[i + 1] = blocks[i + 1], blocks[i]\n\n// Java\nif (blocks[i] > blocks[i + 1]) {\n  int temp = blocks[i];\n  blocks[i] = blocks[i + 1];\n  blocks[i + 1] = temp;\n}`}</code></pre>
        </section>
        <section className="learning-card">
          <p className="font-black uppercase tracking-[0.25em] text-grape">Mini Quiz</p>
          <p className="mt-3 font-bold">What happens when two neighbor blocks are in the wrong order?</p>
          {['It swaps them', 'It deletes both blocks', 'It ignores them forever'].map((answer) => (
            <button key={answer} onClick={() => finishQuiz(answer)} className={`mt-3 block w-full rounded-2xl border p-4 text-left font-bold ${choice === answer ? 'border-grape bg-purple-50' : 'bg-white'}`}>{answer}</button>
          ))}
          {progress && <p className="mt-4 flex items-center gap-2 font-black text-emerald-600"><CheckCircle2/>Correct! +80 XP and the next module is unlocked.</p>}
        </section>
      </aside>
    </div>
  );
}
