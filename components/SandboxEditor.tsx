'use client';

import { useState } from 'react';

const starter = `# Finish the Bubble Sort helper\ndef bubble_sort(blocks):\n    for pass_number in range(len(blocks)):\n        for i in range(len(blocks) - 1):\n            if blocks[i] > blocks[i + 1]:\n                blocks[i], blocks[i + 1] = blocks[i + 1], blocks[i]\n    return blocks\n\nprint(bubble_sort([5, 2, 8, 1, 4]))`;

export function SandboxEditor() {
  const [code, setCode] = useState(starter);
  const [output, setOutput] = useState('Run is mocked locally. Future backend integration can proxy Piston/JDoodle safely.');
  return (
    <section className="learning-card">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="font-black uppercase tracking-[0.3em] text-grape">Project Sandbox</p><h1 className="text-4xl font-black">Write the real code.</h1><p className="mt-2 text-slate-600">Monaco-ready editor area with a safe mocked runner for the first milestone.</p></div>
        <button onClick={() => setOutput(code.includes('blocks[i] > blocks[i + 1]') ? '[1, 2, 4, 5, 8]' : 'Hint: compare two neighbors before swapping.')} className="focus-ring rounded-full bg-ink px-6 py-3 font-bold text-white">Run project</button>
      </div>
      <textarea value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} className="mt-6 h-[420px] w-full resize-none rounded-3xl border border-slate-200 bg-slate-950 p-5 font-mono text-sm text-cyan-100 outline-none ring-cyan-300 focus:ring-4" />
      <pre className="mt-4 rounded-2xl bg-slate-950 p-4 font-mono text-emerald-300">{output}</pre>
    </section>
  );
}
