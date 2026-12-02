"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Building2,
  Heart,
  Send,
  MapPin,
  Calendar,
  Euro,
  SlidersHorizontal,
  ExternalLink,
  MoreHorizontal,
} from "lucide-react";

const companies = [
  {
    id: 1,
    name: "adesso SE",
    city: "Dortmund",
    field: "Fachinformatiker für Anwendungsentwicklung",
    salary: "1,100 €",
    startDate: "01.08.2027",
    status: "Interested",
    favorite: true,
    color: "bg-blue-100 text-blue-700",
    initials: "ad",
  },
  {
    id: 2,
    name: "CANCOM SE",
    city: "Jettingen-Scheppach",
    field: "Fachinformatiker für Anwendungsentwicklung",
    salary: "1,050 €",
    startDate: "01.09.2027",
    status: "Applied",
    favorite: false,
    color: "bg-purple-100 text-purple-700",
    initials: "CA",
  },
  {
    id: 3,
    name: "EDEKA Verbund",
    city: "Minden",
    field: "Fachinformatiker für Anwendungsentwicklung",
    salary: "1,150 €",
    startDate: "01.08.2027",
    status: "Interested",
    favorite: true,
    color: "bg-green-100 text-green-700",
    initials: "ED",
  },
  {
    id: 4,
    name: "Dupp GmbH",
    city: "Haiger",
    field: "Fachinformatiker für Anwendungsentwicklung",
    salary: "950 €",
    startDate: "01.08.2027",
    status: "Not Applied",
    favorite: false,
    color: "bg-orange-100 text-orange-700",
    initials: "DU",
  },
];

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [favorites, setFavorites] = useState(
    companies
      .filter((company) => company.favorite)
      .map((company) => company.id),
  );

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.city.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Favorites" && favorites.includes(company.id)) ||
      company.status === filter;

    return matchesSearch && matchesFilter;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const appliedCount = companies.filter(
    (company) => company.status === "Applied",
  ).length;

  return (
    <div className='min-h-screen bg-[#f8fafc] p-4 md:p-8'>
      <div className='mx-auto max-w-7xl space-y-7'>
        {/* Header */}
        <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
              Companies
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Manage and track your Ausbildung opportunities.
            </p>
          </div>

          <button className='flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700'>
            <Plus size={18} />
            Add Company
          </button>
        </div>

        {/* Statistics */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          <StatCard
            title='Total Companies'
            value={companies.length}
            icon={<Building2 size={20} />}
            color='bg-blue-50 text-blue-600'
          />

          <StatCard
            title='Favorites'
            value={favorites.length}
            icon={<Heart size={20} />}
            color='bg-rose-50 text-rose-600'
          />

          <StatCard
            title='Applications Sent'
            value={appliedCount}
            icon={<Send size={20} />}
            color='bg-green-50 text-green-600'
          />
        </div>

        {/* Search & Filters */}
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
                placeholder='Search companies or cities...'
                className='w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100'
              />
            </div>

            <div className='flex items-center gap-2'>
              <SlidersHorizontal size={18} className='text-gray-400' />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className='flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400 sm:flex-none'
              >
                <option value='All'>All Companies</option>
                <option value='Favorites'>Favorites</option>
                <option value='Interested'>Interested</option>
                <option value='Applied'>Applied</option>
                <option value='Not Applied'>Not Applied</option>
              </select>
            </div>
          </div>
        </div>

        {/* Company List */}
        <div>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-semibold text-gray-900'>
              Your Companies
            </h2>
            <span className='text-sm text-gray-500'>
              {filteredCompanies.length} results
            </span>
          </div>

          <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'
              >
                {/* Company Header */}
                <div className='flex items-start justify-between'>
                  <div className='flex items-center gap-3'>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold ${company.color}`}
                    >
                      {company.initials}
                    </div>

                    <div>
                      <h3 className='font-semibold text-gray-900'>
                        {company.name}
                      </h3>
                      <div className='mt-1 flex items-center gap-1 text-xs text-gray-500'>
                        <MapPin size={13} />
                        {company.city}
                      </div>
                    </div>
                  </div>

                  <div className='flex items-center gap-1'>
                    <button
                      onClick={() => toggleFavorite(company.id)}
                      className='rounded-lg p-2 transition hover:bg-gray-100'
                      aria-label='Toggle favorite'
                    >
                      <Heart
                        size={19}
                        className={
                          favorites.includes(company.id)
                            ? "fill-rose-500 text-rose-500"
                            : "text-gray-400"
                        }
                      />
                    </button>

                    <button className='rounded-lg p-2 text-gray-400 hover:bg-gray-100'>
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                </div>

                {/* Field */}
                <div className='my-5'>
                  <p className='mb-1 text-xs text-gray-400'>
                    Ausbildung Position
                  </p>
                  <p className='text-sm font-medium leading-6 text-gray-700'>
                    {company.field}
                  </p>
                </div>

                {/* Details */}
                <div className='grid grid-cols-2 gap-3 border-t border-gray-100 pt-4'>
                  <div className='flex items-center gap-2'>
                    <Euro size={17} className='text-gray-400' />
                    <div>
                      <p className='text-xs text-gray-400'>Monthly Salary</p>
                      <p className='text-sm font-semibold text-gray-800'>
                        {company.salary}
                      </p>
                    </div>
                  </div>

                  <div className='flex items-center gap-2'>
                    <Calendar size={17} className='text-gray-400' />
                    <div>
                      <p className='text-xs text-gray-400'>Start Date</p>
                      <p className='text-sm font-semibold text-gray-800'>
                        {company.startDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className='mt-5 flex items-center justify-between border-t border-gray-100 pt-4'>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      company.status === "Applied"
                        ? "bg-green-50 text-green-700"
                        : company.status === "Interested"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {company.status}
                  </span>

                  <button className='flex items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-800'>
                    View Details
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}

            {filteredCompanies.length === 0 && (
              <div className='col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center'>
                <Building2 className='mx-auto mb-3 text-gray-300' size={32} />
                <p className='font-medium text-gray-700'>No companies found</p>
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
