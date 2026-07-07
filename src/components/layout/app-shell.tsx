import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * AppShell wraps all authenticated routes with a fixed sidebar + topbar.
 *
 * NOTE (Architecture): Chain workspaces and business workspaces are
 * conceptually distinct (see docs/ARCHITECTURE.md). At this foundation stage
 * they share identical navigation and layout. The split into separate shells
 * should happen here around Phase 2–3 when chain-level and business-level
 * navigation actually diverge.
 */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Fixed sidebar — hidden below md, becomes a slide-over in Phase 2 */}
      <div className="hidden md:flex md:shrink-0">
        <Sidebar />
      </div>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
