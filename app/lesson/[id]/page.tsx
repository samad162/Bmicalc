import { AppShell } from '@/components/AppShell';
import { BubbleSortLesson } from '@/components/BubbleSortLesson';
import { lessons } from '@/lib/content/lessons';
import { notFound } from 'next/navigation';

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) notFound();
  return <AppShell><main className="mx-auto max-w-7xl"><BubbleSortLesson /></main></AppShell>;
}
