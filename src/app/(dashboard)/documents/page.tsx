"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  FileText,
  FileCheck,
  Clock,
  AlertCircle,
  Upload,
  Download,
  Eye,
  MoreHorizontal,
  GraduationCap,
  Languages,
  BriefcaseBusiness,
  Plane,
  FolderOpen,
  Filter,
  File,
  FileImage,
  FileSpreadsheet,
} from "lucide-react";

type DocumentStatus =
  | "Ready"
  | "Pending Translation"
  | "Incomplete"
  | "Under Review";

type DocumentItem = {
  id: number;
  name: string;
  description: string;
  category: string;
  fileType: string;
  fileSize: string;
  lastUpdated: string;
  status: DocumentStatus;
};

const initialDocuments: DocumentItem[] = [
  {
    id: 1,
    name: "Bachelor Degree",
    description: "Bachelor's degree certificate",
    category: "Education",
    fileType: "PDF",
    fileSize: "2.4 MB",
    lastUpdated: "28.11.2026",
    status: "Ready",
  },
  {
    id: 2,
    name: "Master Degree",
    description: "Master's degree certificate",
    category: "Education",
    fileType: "PDF",
    fileSize: "1.8 MB",
    lastUpdated: "25.11.2026",
    status: "Incomplete",
  },
  {
    id: 3,
    name: "German CV",
    description: "Lebenslauf in German",
    category: "Application",
    fileType: "PDF",
    fileSize: "850 KB",
    lastUpdated: "29.11.2026",
    status: "Ready",
  },
  {
    id: 4,
    name: "High School Diploma",
    description: "High school diploma and transcript",
    category: "Education",
    fileType: "PDF",
    fileSize: "3.2 MB",
    lastUpdated: "20.11.2026",
    status: "Pending Translation",
  },
  {
    id: 5,
    name: "German Language Certificate",
    description: "B2 German language certificate",
    category: "Language",
    fileType: "PDF",
    fileSize: "—",
    lastUpdated: "Not uploaded",
    status: "Incomplete",
  },
  {
    id: 6,
    name: "Passport",
    description: "Valid international passport",
    category: "Personal",
    fileType: "PDF",
    fileSize: "1.1 MB",
    lastUpdated: "15.11.2026",
    status: "Ready",
  },
  {
    id: 7,
    name: "Motivation Letter",
    description: "Anschreiben for Ausbildung applications",
    category: "Application",
    fileType: "DOCX",
    fileSize: "420 KB",
    lastUpdated: "27.11.2026",
    status: "Under Review",
  },
  {
    id: 8,
    name: "Visa Documents",
    description: "Documents required for visa application",
    category: "Visa",
    fileType: "PDF",
    fileSize: "—",
    lastUpdated: "Not uploaded",
    status: "Incomplete",
  },
];

const categories = [
  "All",
  "Education",
  "Application",
  "Language",
  "Personal",
  "Visa",
];

const statusStyles: Record<DocumentStatus, string> = {
  Ready: "bg-green-50 text-green-700",
  "Pending Translation": "bg-amber-50 text-amber-700",
  Incomplete: "bg-red-50 text-red-600",
  "Under Review": "bg-blue-50 text-blue-700",
};

const categoryIcons: Record<string, React.ReactNode> = {
  Education: <GraduationCap size={18} />,
  Application: <BriefcaseBusiness size={18} />,
  Language: <Languages size={18} />,
  Personal: <FileText size={18} />,
  Visa: <Plane size={18} />,
};

function getFileIcon(type: string) {
  if (type === "PDF") return <FileText size={20} />;
  if (type === "DOCX") return <FileText size={20} />;
  if (type === "XLSX") return <FileSpreadsheet size={20} />;
  if (type === "JPG" || type === "PNG") return <FileImage size={20} />;
  return <File size={20} />;
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const readyCount = documents.filter((doc) => doc.status === "Ready").length;

  const translationCount = documents.filter(
    (doc) => doc.status === "Pending Translation",
  ).length;

  const incompleteCount = documents.filter(
    (doc) => doc.status === "Incomplete",
  ).length;

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = category === "All" || doc.category === category;

    const matchesStatus = status === "All" || doc.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const updateStatus = (id: number, newStatus: DocumentStatus) => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, status: newStatus } : doc)),
    );
  };

  return (
    <div className='min-h-screen bg-[#f8fafc] p-4 md:p-8'>
      <div className='mx-auto max-w-7xl space-y-7'>
        {/* Header */}
        <div className='flex flex-col justify-between gap-4 sm:flex-row sm:items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
              Documents
            </h1>
            <p className='mt-1 text-sm text-gray-500'>
              Organize and manage all your Ausbildung and visa documents.
            </p>
          </div>

          <button className='flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700'>
            <Upload size={18} />
            Upload Document
          </button>
        </div>

        {/* Statistics */}
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          <StatCard
            title='Total Documents'
            value={documents.length}
            icon={<FolderOpen size={20} />}
            color='bg-blue-50 text-blue-600'
          />

          <StatCard
            title='Ready'
            value={readyCount}
            icon={<FileCheck size={20} />}
            color='bg-green-50 text-green-600'
          />

          <StatCard
            title='Pending Translation'
            value={translationCount}
            icon={<Languages size={20} />}
            color='bg-amber-50 text-amber-600'
          />

          <StatCard
            title='Incomplete'
            value={incompleteCount}
            icon={<AlertCircle size={20} />}
            color='bg-red-50 text-red-600'
          />
        </div>

        {/* Search and Filters */}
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
                placeholder='Search documents...'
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
                <option value='Ready'>Ready</option>
                <option value='Pending Translation'>Pending Translation</option>
                <option value='Incomplete'>Incomplete</option>
                <option value='Under Review'>Under Review</option>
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

        {/* Documents List */}
        <div>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-semibold text-gray-900'>
              Your Documents
            </h2>

            <span className='text-sm text-gray-500'>
              {filteredDocuments.length} results
            </span>
          </div>

          <div className='grid grid-cols-1 gap-4 xl:grid-cols-2'>
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md'
              >
                {/* Document Header */}
                <div className='flex items-start justify-between gap-3'>
                  <div className='flex min-w-0 items-center gap-3'>
                    <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
                      {getFileIcon(doc.fileType)}
                    </div>

                    <div className='min-w-0'>
                      <h3 className='truncate font-semibold text-gray-900'>
                        {doc.name}
                      </h3>

                      <p className='mt-1 text-xs text-gray-500'>
                        {doc.description}
                      </p>
                    </div>
                  </div>

                  <button
                    aria-label='More options'
                    className='rounded-lg p-2 text-gray-400 transition hover:bg-gray-100'
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                {/* Category */}
                <div className='my-5 flex items-center gap-2 text-sm text-gray-500'>
                  {categoryIcons[doc.category]}
                  <span>{doc.category}</span>
                </div>

                {/* File Information */}
                <div className='grid grid-cols-2 gap-3 border-t border-gray-100 pt-4'>
                  <div>
                    <p className='text-xs text-gray-400'>File Type</p>
                    <p className='mt-1 text-sm font-semibold text-gray-800'>
                      {doc.fileType}
                    </p>
                  </div>

                  <div>
                    <p className='text-xs text-gray-400'>File Size</p>
                    <p className='mt-1 text-sm font-semibold text-gray-800'>
                      {doc.fileSize}
                    </p>
                  </div>

                  <div className='col-span-2'>
                    <p className='text-xs text-gray-400'>Last Updated</p>
                    <p className='mt-1 text-sm font-medium text-gray-700'>
                      {doc.lastUpdated}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className='mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4'>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[doc.status]}`}
                  >
                    {doc.status}
                  </span>

                  <div className='flex items-center gap-1'>
                    <select
                      value={doc.status}
                      onChange={(e) =>
                        updateStatus(doc.id, e.target.value as DocumentStatus)
                      }
                      aria-label={`Update ${doc.name} status`}
                      className='max-w-[150px] rounded-lg border border-gray-200 bg-white px-2 py-2 text-xs text-gray-600 outline-none focus:border-blue-400'
                    >
                      <option value='Ready'>Ready</option>
                      <option value='Pending Translation'>
                        Pending Translation
                      </option>
                      <option value='Incomplete'>Incomplete</option>
                      <option value='Under Review'>Under Review</option>
                    </select>

                    <button
                      aria-label='View document'
                      className='rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-blue-600'
                    >
                      <Eye size={17} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredDocuments.length === 0 && (
              <div className='col-span-full rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center'>
                <FolderOpen size={32} className='mx-auto mb-3 text-gray-300' />

                <p className='font-medium text-gray-700'>No documents found</p>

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
