"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Send,
  Clock,
  Calendar,
  MapPin,
  Building2,
  CheckCircle2,
  XCircle,
  MessageSquare,
  ExternalLink,
  MoreHorizontal,
  FileText,
} from "lucide-react";

const initialApplications = [
  {
    id: 1,
    company: "adesso SE",
    position: "Fachinformatiker für Anwendungsentwicklung",
    city: "Dortmund",
    appliedDate: "20.11.2026",
    deadline: "15.01.2027",
    status: "Under Review",
    initials: "ad",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    company: "CANCOM SE",
    position: "Fachinformatiker für Anwendungsentwicklung",
    city: "Jettingen-Scheppach",
    appliedDate: "18.11.2026",
    deadline: "31.12.2026",
    status: "Interview",
    initials: "CA",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 3,
    company: "EDEKA Verbund",
    position: "Fachinformatiker für Anwendungsentwicklung",
    city: "Minden",
    appliedDate: "12.11.2026",
    deadline: "10.01.2027",
    status: "Accepted",
    initials: "ED",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 4,
    company: "Dupp GmbH",
    position: "Fachinformatiker für Anwendungsentwicklung",
    city: "Haiger",
    appliedDate: "05.11.2026",
    deadline: "20.12.2026",
    status: "Rejected",
    initials: "DU",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 5,
    company: "Software Company",
    position: "Fachinformatiker für Anwendungsentwicklung",
    city: "Berlin",
    appliedDate: "02.11.2026",
    deadline: "05.01.2027",
    status: "Sent",
    initials: "SC",
    color: "bg-indigo-100 text-indigo-700",
  },
];

const statusStyles: Record<string, string> = {
  Sent: "bg-blue-50 text-blue-700",
  "Under Review": "bg-amber-50 text-amber-700",
  Interview: "bg-purple-50 text-purple-700",
  Accepted: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.city.toLowerCase().includes(search.toLowerCase()) ||
      application.position.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || application.status === filter;

    return matchesSearch && matchesFilter;
  });

  const updateStatus = (id: number, status: string) => {
    setApplications((prev) =>
      prev.map((application) =>
        application.id === id ? { ...application, status } : application,
      ),
    );
  };

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: <FileText size={20} />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Under Review",
      value: applications.filter(
        (app) => app.status === "Under Review" || app.status === "Sent",
      ).length,
      icon: <Clock size={20} />,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Interviews",
      value: applications.filter((app) => app.status === "Interview").length,
      icon: <MessageSquare size={20} />,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Accepted",
      value: applications.filter((app) => app.status === "Accepted").length,
      icon: <CheckCircle2 size={20} />,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className='min-h-screen bg-[#f8fafc] p-4 md:p-8'>
      <div className='mx-auto max-w-7xl space-y-7'>
        {/* Header */}
        <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
              Applications
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Track and manage all your Ausbildung applications.
            </p>
          </div>

          <button className='flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700'>
            <Plus size={18} />
            Add Application
          </button>
        </div>

        {/* Statistics */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          {stats.map((stat) => (
            <div
              key={stat.title}
              className='flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm'
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
              >
                {stat.icon}
              </div>

              <div>
                <p className='text-sm text-gray-500'>{stat.title}</p>
                <p className='mt-1 text-2xl font-bold text-gray-900'>
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filter */}
        <div className='rounded-2xl border border-gray-100 bg-white p-4 shadow-sm'>
          <div className='flex flex-col gap-3 md:flex-row'>
            <div className='relative flex-1'>
              <Search
                size={18}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search company, position or city...'
                className='w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className='rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-400'
            >
              <option value='All'>All Statuses</option>
              <option value='Sent'>Sent</option>
              <option value='Under Review'>Under Review</option>
              <option value='Interview'>Interview</option>
              <option value='Accepted'>Accepted</option>
              <option value='Rejected'>Rejected</option>
            </select>
          </div>
        </div>

        {/* Applications List */}
        <div>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-semibold text-gray-900'>
              Your Applications
            </h2>

            <span className='text-sm text-gray-500'>
              {filteredApplications.length} results
            </span>
          </div>

          <div className='grid grid-cols-1 gap-4 xl:grid-cols-2'>
            {filteredApplications.map((application) => (
              <div
                key={application.id}
                className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md'
              >
                {/* Company Header */}
                <div className='flex items-start justify-between gap-3'>
                  <div className='flex min-w-0 items-center gap-3'>
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${application.color}`}
                    >
                      {application.initials}
                    </div>

                    <div className='min-w-0'>
                      <h3 className='truncate font-semibold text-gray-900'>
                        {application.company}
                      </h3>

                      <div className='mt-1 flex items-center gap-1 text-xs text-gray-500'>
                        <MapPin size={13} />
                        {application.city}
                      </div>
                    </div>
                  </div>

                  <button
                    aria-label='More options'
                    className='rounded-lg p-2 text-gray-400 transition hover:bg-gray-100'
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                {/* Position */}
                <div className='my-5'>
                  <p className='mb-1 text-xs text-gray-400'>Applied Position</p>

                  <p className='text-sm font-medium leading-6 text-gray-700'>
                    {application.position}
                  </p>
                </div>

                {/* Dates */}
                <div className='grid grid-cols-2 gap-3 border-t border-gray-100 pt-4'>
                  <div className='flex items-center gap-2'>
                    <Send size={17} className='shrink-0 text-gray-400' />

                    <div>
                      <p className='text-xs text-gray-400'>Applied Date</p>
                      <p className='text-sm font-semibold text-gray-800'>
                        {application.appliedDate}
                      </p>
                    </div>
                  </div>

                  <div className='flex items-center gap-2'>
                    <Calendar size={17} className='shrink-0 text-gray-400' />

                    <div>
                      <p className='text-xs text-gray-400'>Deadline</p>
                      <p className='text-sm font-semibold text-gray-800'>
                        {application.deadline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4'>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>

                  <div className='flex items-center gap-2'>
                    <select
                      value={application.status}
                      onChange={(e) =>
                        updateStatus(application.id, e.target.value)
                      }
                      aria-label={`Update ${application.company} status`}
                      className='max-w-[145px] rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs text-gray-600 outline-none focus:border-blue-400'
                    >
                      <option value='Sent'>Sent</option>
                      <option value='Under Review'>Under Review</option>
                      <option value='Interview'>Interview</option>
                      <option value='Accepted'>Accepted</option>
                      <option value='Rejected'>Rejected</option>
                    </select>

                    <button className='flex items-center gap-1 whitespace-nowrap text-sm font-medium text-blue-600 transition hover:text-blue-800'>
                      Details
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredApplications.length === 0 && (
              <div className='col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center'>
                <Building2 className='mx-auto mb-3 text-gray-300' size={32} />

                <p className='font-medium text-gray-700'>
                  No applications found
                </p>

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
