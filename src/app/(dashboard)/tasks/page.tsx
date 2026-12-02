"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  CalendarDays,
  BookOpen,
  FileText,
  BriefcaseBusiness,
  Plane,
  MoreHorizontal,
  ListTodo,
  Filter,
  Circle,
  Check,
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  dueDate: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Prepare German CV",
    description: "Update Lebenslauf for Ausbildung applications.",
    category: "Documents",
    priority: "High",
    dueDate: "05.12.2026",
    completed: false,
  },
  {
    id: 2,
    title: "Study German B2",
    description: "Complete the next chapter of Sicher! B2.",
    category: "Language",
    priority: "High",
    dueDate: "04.12.2026",
    completed: false,
  },
  {
    id: 3,
    title: "Research Ausbildung Companies",
    description: "Find new IT companies offering Ausbildung positions.",
    category: "Applications",
    priority: "Medium",
    dueDate: "06.12.2026",
    completed: false,
  },
  {
    id: 4,
    title: "Update GitHub Portfolio",
    description: "Add recent projects and improve repository descriptions.",
    category: "Career",
    priority: "Medium",
    dueDate: "08.12.2026",
    completed: true,
  },
  {
    id: 5,
    title: "Translate Educational Documents",
    description: "Prepare certificates for official German translation.",
    category: "Documents",
    priority: "High",
    dueDate: "10.12.2026",
    completed: false,
  },
  {
    id: 6,
    title: "Practice German Speaking",
    description:
      "Practice introducing yourself and answering interview questions.",
    category: "Language",
    priority: "Medium",
    dueDate: "03.12.2026",
    completed: false,
  },
  {
    id: 7,
    title: "Research Visa Requirements",
    description: "Review the documents required for an Ausbildung visa.",
    category: "Visa",
    priority: "Low",
    dueDate: "12.12.2026",
    completed: false,
  },
];

const categories = [
  "All",
  "Language",
  "Documents",
  "Applications",
  "Career",
  "Visa",
];

const priorityStyles = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-green-50 text-green-600",
};

const categoryIcons: Record<string, React.ReactNode> = {
  Language: <BookOpen size={16} />,
  Documents: <FileText size={16} />,
  Applications: <BriefcaseBusiness size={16} />,
  Career: <BriefcaseBusiness size={16} />,
  Visa: <Plane size={16} />,
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.filter((task) => !task.completed).length;

  const progress =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const overdueCount = tasks.filter((task) => {
    const [day, month, year] = task.dueDate.split(".");
    const dueDate = new Date(Number(year), Number(month) - 1, Number(day));
    return !task.completed && dueDate < new Date(2026, 11, 2);
  }).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || task.category === category;

    const matchesStatus =
      status === "All" ||
      (status === "Completed" && task.completed) ||
      (status === "Pending" && !task.completed);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className='min-h-screen bg-[#f8fafc] p-4 md:p-8'>
      <div className='mx-auto max-w-7xl space-y-7'>
        {/* Header */}
        <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
              Tasks
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Organize your tasks and stay on track with your Germany journey.
            </p>
          </div>

          <button className='flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700'>
            <Plus size={18} />
            Add Task
          </button>
        </div>

        {/* Progress Overview */}
        <div className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6'>
          <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
            <div>
              <p className='text-sm font-medium text-gray-500'>
                Overall Progress
              </p>
              <div className='mt-2 flex items-baseline gap-2'>
                <h2 className='text-3xl font-bold text-gray-900'>
                  {progress}%
                </h2>
                <span className='text-sm text-gray-400'>
                  {completedCount} of {tasks.length} tasks completed
                </span>
              </div>
            </div>

            <div className='flex items-center gap-2 text-sm text-gray-500'>
              <CheckCircle2 size={18} className='text-green-500' />
              Keep going!
            </div>
          </div>

          <div className='mt-5 h-2.5 overflow-hidden rounded-full bg-gray-100'>
            <div
              className='h-full rounded-full bg-blue-600 transition-all duration-500'
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Statistics */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          <StatCard
            title='Total Tasks'
            value={tasks.length}
            icon={<ListTodo size={20} />}
            color='bg-blue-50 text-blue-600'
          />

          <StatCard
            title='Completed'
            value={completedCount}
            icon={<CheckCircle2 size={20} />}
            color='bg-green-50 text-green-600'
          />

          <StatCard
            title='Pending'
            value={pendingCount}
            icon={<Clock size={20} />}
            color='bg-amber-50 text-amber-600'
          />

          <StatCard
            title='Overdue'
            value={overdueCount}
            icon={<AlertCircle size={20} />}
            color='bg-red-50 text-red-600'
          />
        </div>

        {/* Filters */}
        <div className='rounded-2xl border border-gray-100 bg-white p-4 shadow-sm space-y-4'>
          <div className='flex flex-col gap-3 md:flex-row'>
            <div className='relative flex-1'>
              <Search
                size={18}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search tasks...'
                className='w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <div className='flex items-center gap-2'>
              <Filter size={17} className='text-gray-400' />

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className='flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400'
              >
                <option value='All'>All Statuses</option>
                <option value='Pending'>Pending</option>
                <option value='Completed'>Completed</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div className='flex gap-2 overflow-x-auto pb-1'>
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  category === item
                    ? "bg-blue-600 text-white"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-semibold text-gray-900'>Your Tasks</h2>

            <span className='text-sm text-gray-500'>
              {filteredTasks.length} results
            </span>
          </div>

          <div className='space-y-3'>
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center sm:p-5 ${
                  task.completed ? "opacity-70" : ""
                }`}
              >
                {/* Checkbox and Task Info */}
                <div className='flex min-w-0 flex-1 items-start gap-3'>
                  <button
                    onClick={() => toggleTask(task.id)}
                    aria-label={
                      task.completed
                        ? "Mark as incomplete"
                        : "Mark as completed"
                    }
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      task.completed
                        ? "border-green-500 bg-green-500 text-white"
                        : "border-gray-300 text-transparent hover:border-blue-500"
                    }`}
                  >
                    {task.completed && <Check size={14} />}
                  </button>

                  <div className='min-w-0 flex-1'>
                    <h3
                      className={`font-semibold ${
                        task.completed
                          ? "text-gray-400 line-through"
                          : "text-gray-900"
                      }`}
                    >
                      {task.title}
                    </h3>

                    <p className='mt-1 text-sm text-gray-500'>
                      {task.description}
                    </p>

                    <div className='mt-3 flex flex-wrap items-center gap-3'>
                      <span className='flex items-center gap-1.5 text-xs text-gray-500'>
                        {categoryIcons[task.category]}
                        {task.category}
                      </span>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}
                      >
                        {task.priority} Priority
                      </span>
                    </div>
                  </div>
                </div>

                {/* Due Date and Actions */}
                <div className='flex items-center justify-between gap-3 border-t border-gray-100 pt-3 sm:border-t-0 sm:pt-0 sm:pl-4'>
                  <div className='flex items-center gap-2'>
                    <CalendarDays size={16} className='text-gray-400' />

                    <div>
                      <p className='text-xs text-gray-400'>Due Date</p>
                      <p className='text-sm font-medium text-gray-700'>
                        {task.dueDate}
                      </p>
                    </div>
                  </div>

                  <button
                    aria-label='Task options'
                    className='rounded-lg p-2 text-gray-400 transition hover:bg-gray-100'
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </div>
            ))}

            {filteredTasks.length === 0 && (
              <div className='rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center'>
                <ListTodo size={32} className='mx-auto mb-3 text-gray-300' />

                <p className='font-medium text-gray-700'>No tasks found</p>

                <p className='mt-1 text-sm text-gray-400'>
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className='flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm'>
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
      >
        {icon}
      </div>

      <div>
        <p className='text-sm text-gray-500'>{title}</p>
        <p className='mt-1 text-2xl font-bold text-gray-900'>{value}</p>
      </div>
    </div>
  );
}
