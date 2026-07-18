import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    ok: true,
    userId: body.userId ?? 'demo-learner',
    completedLesson: body.lessonId,
    xpAwarded: body.xp ?? 80,
    unlockedLesson: 'classes-cookie-cutter'
  });
}
