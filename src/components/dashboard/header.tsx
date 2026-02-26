import type { RobotState } from '@/lib/types';

export function Header({ status }: { status: RobotState['system_status'] }) {
  const isOnline = status === 'Online';
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6 lg:px-8">
      <h1 className="font-headline text-xl font-bold tracking-tighter text-foreground sm:text-2xl">
        Industrial Sentinel
      </h1>
      <div className="flex items-center gap-2">
        <div className="relative flex h-3 w-3">
          {isOnline && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
          )}
          <span
            className={`relative inline-flex h-3 w-3 rounded-full ${
              isOnline ? 'bg-green-500' : 'bg-destructive'
            }`}
          ></span>
        </div>
        <span className="text-sm font-medium text-muted-foreground">{status}</span>
      </div>
    </header>
  );
}
