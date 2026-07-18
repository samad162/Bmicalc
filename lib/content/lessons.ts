export type Lesson = {
  id: string;
  title: string;
  track: 'DSA' | 'OOP' | 'Python' | 'Java';
  order: number;
  xp: number;
  status: 'unlocked' | 'locked' | 'complete';
  quiz: { question: string; options: string[]; answer: string };
};

export const lessons: Lesson[] = [
  {
    id: 'bubble-sort',
    title: 'Bubble Sort Playground',
    track: 'DSA',
    order: 1,
    xp: 80,
    status: 'unlocked',
    quiz: {
      question: 'What does Bubble Sort do when two neighbor blocks are in the wrong order?',
      options: ['It swaps them', 'It deletes both blocks', 'It ignores them forever'],
      answer: 'It swaps them'
    }
  },
  { id: 'classes-cookie-cutter', title: 'Classes & Objects', track: 'OOP', order: 2, xp: 100, status: 'locked', quiz: { question: '', options: [], answer: '' } },
  { id: 'loops-train', title: 'Loops as Train Rides', track: 'Python', order: 3, xp: 90, status: 'locked', quiz: { question: '', options: [], answer: '' } },
  { id: 'trees-family', title: 'Trees as Families', track: 'DSA', order: 4, xp: 120, status: 'locked', quiz: { question: '', options: [], answer: '' } }
];

export const demoUser = {
  id: 'demo-learner',
  name: 'Maya',
  level: 1,
  xp: 120,
  completedLessons: [] as string[]
};
