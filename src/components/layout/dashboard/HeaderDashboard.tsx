import { Search, Bell, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className='flex h-20 items-center justify-between border-b bg-card px-8'>
      {/* Search */}
      <div className='relative w-full max-w-md'>
        <Search
          size={18}
          className='absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground'
        />

        <input
          type='text'
          placeholder='Search anything...'
          className='h-10 w-full rounded-xl border bg-background pl-10 pr-4 text-sm outline-none transition focus:ring-2 focus:ring-ring/30'
        />
      </div>

      {/* Actions */}
      <div className='ml-6 flex items-center gap-3'>
        <Button
          variant='ghost'
          size='icon'
          className='relative'
          aria-label='Notifications'
        >
          <Bell size={19} />

          <span className='absolute right-2 top-2 size-2 rounded-full bg-destructive' />
        </Button>

        <div className='h-8 w-px bg-border' />

        <button className='flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-muted'>
          <div className='flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-semibold'>
            M
          </div>

          <div className='hidden text-left sm:block'>
            <p className='text-sm font-semibold'>My Workspace</p>
            <p className='text-xs text-muted-foreground'>Personal Account</p>
          </div>

          <ChevronDown size={16} className='text-muted-foreground' />
        </button>
      </div>
    </header>
  );
}
