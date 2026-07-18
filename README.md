# Tiny-to-Tech Academy

A Next.js learning platform that teaches Python, Java, OOP, and DSA by moving from toddler-simple visual analogies to logic blocks and then real syntax.

## Routes

- `/dashboard` — gamified module map with XP and locked/unlocked lessons.
- `/lesson/[id]` — interactive lesson layout; the first implemented lesson is `/lesson/bubble-sort`.
- `/project-sandbox` — Monaco-ready code sandbox surface with a safe mocked runner for the initial milestone.

## Data Model

The initial PostgreSQL schema lives in `lib/db/schema.sql` and includes users, lessons, and user lesson progress.

## Local Development

```bash
npm install
npm run dev
```

> Note: this environment blocked npm package downloads from the registry, so dependencies may need to be installed in a permitted network environment.
