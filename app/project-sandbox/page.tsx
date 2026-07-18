import { AppShell } from '@/components/AppShell';
import { SandboxEditor } from '@/components/SandboxEditor';

export default function ProjectSandboxPage() {
  return <AppShell><main className="mx-auto max-w-7xl"><SandboxEditor /></main></AppShell>;
}
