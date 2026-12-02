"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const opportunities = [
  {
    id: 1,
    company: "Dupp GmbH",
    initials: "D",
    title: "Fachinformatiker für Anwendungsentwicklung",
    city: "Haiger",
    salary: "1,050 €",
    start: "August 2027",
    type: "Software Development",
    level: "High Match",
  },
  {
    id: 2,
    company: "adesso SE",
    initials: "A",
    title: "Ausbildung Fachinformatiker Anwendungsentwicklung",
    city: "Dortmund",
    salary: "1,100 €",
    start: "August 2027",
    type: "Software Development",
    level: "Good Match",
  },
  {
    id: 3,
    company: "CANCOM",
    initials: "C",
    title: "Fachinformatiker für Systemintegration",
    city: "Jettingen-Scheppach",
    salary: "1,000 €",
    start: "September 2027",
    type: "IT & Systems",
    level: "Good Match",
  },
  {
    id: 4,
    company: "EDEKA",
    initials: "E",
    title: "Fachinformatiker für Anwendungsentwicklung",
    city: "Minden",
    salary: "1,150 €",
    start: "August 2027",
    type: "Software Development",
    level: "High Match",
  },
];

export default function OpportunitiesPage() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All locations");
  const [category, setCategory] = useState("All categories");
  const [saved, setSaved] = useState<number[]>([]);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.company.toLowerCase().includes(search.toLowerCase());

      const matchesCity = city === "All locations" || item.city === city;

      const matchesCategory =
        category === "All categories" || item.type === category;

      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [search, city, category]);

  const toggleSaved = (id: number) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>
            Ausbildung Opportunities
          </h1>
          <p className='text-sm text-gray-500 mt-1'>
            Discover opportunities and find your next career step in Germany.
          </p>
        </div>

        <div className='flex items-center gap-2'>
          <span className='text-sm text-gray-500'>Saved:</span>
          <span className='px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold'>
            {saved.length}
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className='bg-white border border-gray-100 rounded-xl p-4 shadow-sm'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
          <input
            type='text'
            placeholder='Search job title or company...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className='h-11 px-3 rounded-lg border border-gray-200 text-sm text-gray-600 outline-none focus:border-indigo-500'
          >
            <option>All locations</option>
            <option>Haiger</option>
            <option>Dortmund</option>
            <option>Jettingen-Scheppach</option>
            <option>Minden</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='h-11 px-3 rounded-lg border border-gray-200 text-sm text-gray-600 outline-none focus:border-indigo-500'
          >
            <option>All categories</option>
            <option>Software Development</option>
            <option>IT & Systems</option>
          </select>
        </div>
      </div>

      {/* Results Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='font-semibold text-gray-800'>
            Available opportunities
          </h2>
          <p className='text-xs text-gray-400 mt-1'>
            {filteredOpportunities.length} opportunities found
          </p>
        </div>
      </div>

      {/* Opportunity Cards */}
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>
        {filteredOpportunities.map((item) => (
          <div
            key={item.id}
            className='bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition'
          >
            <div className='flex justify-between items-start gap-3'>
              <div className='flex items-center gap-3 min-w-0'>
                <div className='w-12 h-12 shrink-0 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg font-bold'>
                  {item.initials}
                </div>

                <div className='min-w-0'>
                  <h3 className='font-semibold text-gray-900 text-sm'>
                    {item.company}
                  </h3>
                  <p className='text-xs text-gray-400 mt-1'>
                    {item.city}, Germany
                  </p>
                </div>
              </div>

              <button
                onClick={() => toggleSaved(item.id)}
                aria-label='Save opportunity'
                className={`text-xl ${
                  saved.includes(item.id)
                    ? "text-indigo-600"
                    : "text-gray-300 hover:text-indigo-500"
                }`}
              >
                {saved.includes(item.id) ? "★" : "☆"}
              </button>
            </div>

            <h3 className='text-sm font-semibold text-gray-800 mt-5 leading-6'>
              {item.title}
            </h3>

            <div className='flex flex-wrap gap-2 mt-4'>
              <span className='text-xs px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-600'>
                {item.level}
              </span>

              <span className='text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-600'>
                {item.type}
              </span>
            </div>

            <div className='grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-gray-100'>
              <div>
                <p className='text-xs text-gray-400'>Monthly salary</p>
                <p className='text-sm font-semibold text-gray-800 mt-1'>
                  {item.salary}
                </p>
              </div>

              <div>
                <p className='text-xs text-gray-400'>Starting date</p>
                <p className='text-sm font-semibold text-gray-800 mt-1'>
                  {item.start}
                </p>
              </div>
            </div>

            <div className='flex gap-2 mt-5'>
              <Link
                href={`/opportunities/${item.id}`}
                className='flex-1 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition'
              >
                View details
              </Link>

              <Link
                href='/applications'
                className='flex-1 h-10 flex items-center justify-center rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition'
              >
                Apply
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredOpportunities.length === 0 && (
        <div className='bg-white border border-gray-100 rounded-xl p-12 text-center'>
          <p className='text-gray-700 font-medium'>No opportunities found</p>
          <p className='text-sm text-gray-400 mt-2'>
            Try changing your search or filters.
          </p>
        </div>
      )}
    </div>
  );
}
