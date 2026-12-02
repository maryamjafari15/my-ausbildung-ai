import Link from "next/link";
import type { ElementType } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
  Building2,
  Send,
  CalendarCheck,
  ClipboardList,
  ArrowUpRight,
  Plus,
  CalendarDays,
  Clock3,
  FileText,
  CheckCircle2,
  Circle,
  MapPin,
  BriefcaseBusiness,
  MoreHorizontal,
} from "lucide-react";

// Mock statistics
const stats = [
  {
    title: "Companies",
    value: "12",
    description: "Companies tracked",
    icon: Building2,
  },
  {
    title: "Applications",
    value: "08",
    description: "Active applications",
    icon: Send,
  },
  {
    title: "Interviews",
    value: "03",
    description: "Upcoming interviews",
    icon: CalendarCheck,
  },
  {
    title: "Pending Tasks",
    value: "05",
    description: "Tasks to complete",
    icon: ClipboardList,
  },
];

// Mock applications
const applications = [
  {
    id: 1,
    company: "Example Company",
    position: "Fachinformatiker AE",
    location: "Berlin, Germany",
    date: "Nov 28, 2026",
    status: "Applied",
  },
  {
    id: 2,
    company: "Tech Solutions GmbH",
    position: "Software Developer",
    location: "Hamburg, Germany",
    date: "Nov 25, 2026",
    status: "Interview",
  },
  {
    id: 3,
    company: "Digital Systems",
    position: "Fachinformatiker AE",
    location: "Munich, Germany",
    date: "Nov 20, 2026",
    status: "Reviewing",
  },
];

// Mock tasks
const tasks = [
  {
    id: 1,
    title: "Prepare application documents",
    date: "Today",
    priority: "High",
  },
  {
    id: 2,
    title: "Follow up with a company",
    date: "Tomorrow",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Review German vocabulary",
    date: "Dec 05",
    priority: "Low",
  },
];

// Progress stages
const stages = [
  { label: "Research", completed: true },
  { label: "Documents", completed: true },
  { label: "Applications", completed: false },
  { label: "Visa", completed: false },
];

export default function DashboardPage() {
  return (
    <div className='space-y-4'>
      {/* Welcome Section */}
      <section className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-xl font-semibold tracking-tight text-foreground sm:text-2xl'>
            Good morning!
          </h1>

          <p className='mt-1 text-xs text-muted-foreground sm:text-sm'>
            Here is your Ausbildung journey overview.
          </p>
        </div>

        <Link
          href='/dashboard/applications'
          className='inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90 sm:w-auto'
        >
          <Plus size={16} />
          Add Application
        </Link>
      </section>

      {/* Statistics */}
      <section className='grid grid-cols-2 gap-3 xl:grid-cols-4'>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className='border-border/70 shadow-none transition hover:shadow-sm'
            >
              <CardContent className='flex items-start justify-between gap-2 p-3 sm:p-4'>
                <div className='min-w-0 space-y-1'>
                  <p className='text-xs text-muted-foreground sm:text-sm'>
                    {stat.title}
                  </p>

                  <p className='text-2xl font-semibold tracking-tight sm:text-3xl'>
                    {stat.value}
                  </p>

                  <p className='text-[10px] text-muted-foreground sm:text-xs'>
                    {stat.description}
                  </p>
                </div>

                <div className='shrink-0 rounded-lg bg-primary/10 p-2 text-primary sm:p-2.5'>
                  <Icon size={19} strokeWidth={1.8} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Journey Progress */}
      <section>
        <Card className='border-border/70 shadow-none'>
          <CardContent className='p-4'>
            <div className='flex items-center justify-between gap-3'>
              <div>
                <h2 className='text-sm font-semibold tracking-tight sm:text-base'>
                  Your Ausbildung Journey
                </h2>

                <p className='mt-1 text-xs text-muted-foreground'>
                  Track your progress towards your goal.
                </p>
              </div>

              <Badge
                variant='secondary'
                className='shrink-0 bg-emerald-50 text-xs text-emerald-700 hover:bg-emerald-50'
              >
                In progress
              </Badge>
            </div>

            <div className='mt-4 flex items-end justify-between'>
              <p className='text-2xl font-semibold tracking-tight'>65%</p>

              <p className='text-xs text-muted-foreground'>Overall progress</p>
            </div>

            <div className='mt-2 h-1.5 overflow-hidden rounded-full bg-muted'>
              <div className='h-full w-[65%] rounded-full bg-primary transition-all' />
            </div>

            <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4'>
              {stages.map((stage) => (
                <div key={stage.label} className='flex items-center gap-2'>
                  {stage.completed ? (
                    <CheckCircle2
                      size={16}
                      className='shrink-0 text-emerald-600'
                    />
                  ) : (
                    <Circle
                      size={16}
                      className='shrink-0 text-muted-foreground/50'
                    />
                  )}

                  <span
                    className={`text-xs sm:text-sm ${
                      stage.completed
                        ? "font-medium text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Applications & Tasks */}
      <section className='grid gap-4 xl:grid-cols-[1.6fr_1fr]'>
        {/* Recent Applications */}
        <Card className='min-w-0 border-border/70 shadow-none'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 px-4 pb-2 pt-4'>
            <div>
              <CardTitle className='text-sm sm:text-base'>
                Recent Applications
              </CardTitle>

              <CardDescription className='mt-1 text-xs'>
                Keep track of your latest applications.
              </CardDescription>
            </div>

            <Link
              href='/dashboard/applications'
              className='flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:underline'
            >
              View all
              <ArrowUpRight size={14} />
            </Link>
          </CardHeader>

          <CardContent className='px-4 pb-3'>
            {applications.map((application) => (
              <div
                key={application.id}
                className='flex flex-col gap-2 border-t py-3 first:border-t-0 sm:flex-row sm:items-center sm:justify-between'
              >
                <div className='flex min-w-0 items-start gap-2.5'>
                  <div className='shrink-0 rounded-lg bg-primary/10 p-2 text-primary'>
                    <BriefcaseBusiness size={17} strokeWidth={1.8} />
                  </div>

                  <div className='min-w-0 space-y-1'>
                    <p className='text-xs font-medium sm:text-sm'>
                      {application.position}
                    </p>

                    <p className='text-xs text-muted-foreground'>
                      {application.company}
                    </p>

                    <div className='flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[10px] text-muted-foreground sm:text-xs'>
                      <span className='flex items-center gap-1'>
                        <MapPin size={12} />
                        {application.location}
                      </span>

                      <span className='flex items-center gap-1'>
                        <CalendarDays size={12} />
                        {application.date}
                      </span>
                    </div>
                  </div>
                </div>

                <ApplicationStatus status={application.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className='min-w-0 border-border/70 shadow-none'>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 px-4 pb-2 pt-4'>
            <div>
              <CardTitle className='text-sm sm:text-base'>
                Upcoming Tasks
              </CardTitle>

              <CardDescription className='mt-1 text-xs'>
                Things you need to take care of.
              </CardDescription>
            </div>

            <Link
              href='/dashboard/tasks'
              className='shrink-0 text-xs font-medium text-primary hover:underline'
            >
              View all
            </Link>
          </CardHeader>

          <CardContent className='space-y-3 px-4 pb-3'>
            {tasks.map((task) => (
              <div key={task.id} className='flex items-start gap-2.5'>
                <Circle
                  size={16}
                  className='mt-0.5 shrink-0 text-muted-foreground/50'
                />

                <div className='min-w-0 flex-1 space-y-1.5'>
                  <p className='text-xs font-medium leading-5 sm:text-sm'>
                    {task.title}
                  </p>

                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='flex items-center gap-1 text-[10px] text-muted-foreground sm:text-xs'>
                      <Clock3 size={12} />
                      {task.date}
                    </span>

                    <Badge
                      variant='outline'
                      className={`px-1.5 py-0 text-[10px] font-medium ${
                        task.priority === "High"
                          ? "border-red-200 text-red-600"
                          : task.priority === "Medium"
                            ? "border-amber-200 text-amber-600"
                            : "border-border text-muted-foreground"
                      }`}
                    >
                      {task.priority}
                    </Badge>
                  </div>
                </div>

                <button
                  type='button'
                  aria-label={`More options for ${task.title}`}
                  className='shrink-0 rounded-md p-1 text-muted-foreground transition hover:bg-muted'
                >
                  <MoreHorizontal size={16} />
                </button>
              </div>
            ))}

            <Link
              href='/dashboard/tasks'
              className='flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-xs font-medium text-muted-foreground transition hover:bg-muted/50 hover:text-foreground'
            >
              <Plus size={14} />
              Add new task
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Quick Actions */}
      <section>
        <div className='mb-2'>
          <h2 className='text-sm font-semibold'>Quick Actions</h2>

          <p className='mt-0.5 text-xs text-muted-foreground'>
            Shortcuts to your frequently used tools.
          </p>
        </div>

        <div className='grid gap-2 sm:grid-cols-3'>
          <QuickAction
            icon={Building2}
            title='Add Company'
            description='Save a new Ausbildung opportunity'
            href='/dashboard/companies'
          />

          <QuickAction
            icon={FileText}
            title='Upload Document'
            description='Manage your application documents'
            href='/dashboard/documents'
          />

          <QuickAction
            icon={CalendarCheck}
            title='Create Task'
            description='Plan your next step'
            href='/dashboard/tasks'
          />
        </div>
      </section>
    </div>
  );
}

// Application status component
function ApplicationStatus({ status }: { status: string }) {
  const variants: Record<string, "default" | "secondary" | "outline"> = {
    Applied: "secondary",
    Interview: "default",
    Reviewing: "outline",
  };

  return (
    <Badge
      variant={variants[status] ?? "secondary"}
      className='w-fit shrink-0 text-[10px]'
    >
      {status}
    </Badge>
  );
}

// Quick Action component
function QuickAction({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: ElementType;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className='min-w-0'>
      <Card className='h-full border-border/70 shadow-none transition hover:border-primary/40 hover:shadow-sm'>
        <CardContent className='flex items-center gap-2.5 p-3'>
          <div className='shrink-0 rounded-lg bg-primary/10 p-2 text-primary'>
            <Icon size={18} strokeWidth={1.8} />
          </div>

          <div className='min-w-0 flex-1'>
            <p className='text-xs font-medium sm:text-sm'>{title}</p>

            <p className='mt-0.5 text-[10px] text-muted-foreground sm:text-xs'>
              {description}
            </p>
          </div>

          <ArrowUpRight size={15} className='shrink-0 text-muted-foreground' />
        </CardContent>
      </Card>
    </Link>
  );
}
