"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Send,
  CalendarDays,
  FileText,
  Settings,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const workspaceItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Companies",
    href: "/companies",
    icon: Building2,
  },
  {
    title: "Applications",
    href: "/applications",
    icon: Send,
  },
  {
    title: "Tasks & Calendar",
    href: "/tasks",
    icon: CalendarDays,
  },
];

const personalItems = [
  {
    title: "Documents",
    href: "/documents",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  const renderItems = (items: typeof workspaceItems) =>
    items.map((item) => {
      const isActive = pathname === item.href;

      const Icon = item.icon;

      return (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            isActive
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <Icon size={19} strokeWidth={1.8} />
          <span>{item.title}</span>
        </Link>
      );
    });

  return (
    <aside className='flex h-screen w-64 shrink-0 flex-col border-r bg-sidebar px-4 py-6'>
      {/* Logo */}
      <Link href='/' className='mb-10 flex items-center gap-3 px-2'>
        <div className='flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
          <GraduationCap size={23} />
        </div>

        <div>
          <h1 className='text-base font-bold tracking-tight'>MyAusbildung</h1>
          <p className='text-xs text-muted-foreground'>AI Workspace</p>
        </div>
      </Link>

      {/* Workspace */}
      <div className='space-y-2'>
        <p className='px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
          Workspace
        </p>

        <nav className='space-y-1'>{renderItems(workspaceItems)}</nav>
      </div>

      {/* Personal */}
      <div className='mt-8 space-y-2'>
        <p className='px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
          Personal
        </p>

        <nav className='space-y-1'>{renderItems(personalItems)}</nav>
      </div>

      {/* AI Assistant */}
      <div className='mt-auto rounded-2xl border bg-card p-4'>
        <div className='mb-3 flex size-9 items-center justify-center rounded-xl bg-lavender'>
          <Sparkles size={19} className='text-foreground' />
        </div>

        <h3 className='text-sm font-semibold'>AI Assistant</h3>

        <p className='mt-1 text-xs leading-relaxed text-muted-foreground'>
          Your intelligent companion for your Germany journey.
        </p>
      </div>
    </aside>
  );
}
