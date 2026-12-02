"use client";

import { useState } from "react";

const initialSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Git",
  "WordPress",
];

export default function ProfilePage() {
  const [skills, setSkills] = useState(initialSkills);
  const [newSkill, setNewSkill] = useState("");
  const [saved, setSaved] = useState(false);

  const addSkill = () => {
    const value = newSkill.trim();

    if (value && !skills.includes(value)) {
      setSkills((prev) => [...prev, value]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((item) => item !== skill));
  };

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-bold text-gray-900'>My Profile</h1>
        <p className='text-sm text-gray-500 mt-1'>
          Manage your personal information and professional background.
        </p>
      </div>

      {/* Profile Overview */}
      <div className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <div className='flex flex-col sm:flex-row sm:items-center gap-5'>
          <div className='w-20 h-20 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-bold shrink-0'>
            MJ
          </div>

          <div className='flex-1'>
            <h2 className='text-xl font-bold text-gray-900'>Maryam Jafari</h2>

            <p className='text-sm text-gray-500 mt-1'>
              Aspiring Software Developer
            </p>

            <div className='flex flex-wrap gap-3 mt-3 text-xs text-gray-500'>
              <span>📍 Tehran, Iran</span>
              <span>✉️ maryam@example.com</span>
            </div>
          </div>

          <div>
            <span className='inline-flex px-3 py-2 rounded-lg bg-green-50 text-green-700 text-xs font-semibold'>
              Profile in progress
            </span>
          </div>
        </div>

        {/* Profile Completion */}
        <div className='mt-6 pt-5 border-t border-gray-100'>
          <div className='flex justify-between items-center mb-2'>
            <span className='text-sm font-medium text-gray-700'>
              Profile completion
            </span>

            <span className='text-sm font-semibold text-indigo-600'>75%</span>
          </div>

          <div className='w-full h-2 bg-gray-100 rounded-full overflow-hidden'>
            <div className='w-3/4 h-full bg-indigo-600 rounded-full' />
          </div>

          <p className='text-xs text-gray-400 mt-2'>
            Complete your profile to get better Ausbildung recommendations.
          </p>
        </div>
      </div>

      {/* Personal Information */}
      <section className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <div className='mb-5'>
          <h2 className='font-semibold text-gray-900'>Personal Information</h2>
          <p className='text-xs text-gray-400 mt-1'>
            Your basic contact information.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              First name
            </label>
            <input
              defaultValue='Maryam'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Last name
            </label>
            <input
              defaultValue='Jafari'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Email address
            </label>
            <input
              type='email'
              defaultValue='maryam@example.com'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Phone number
            </label>
            <input
              type='tel'
              placeholder='Enter your phone number'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Current location
            </label>
            <input
              defaultValue='Tehran, Iran'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Target country
            </label>
            <input
              defaultValue='Germany'
              className='w-full h-11 px-4 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            />
          </div>
        </div>
      </section>

      {/* Education */}
      <section className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <div className='flex justify-between items-center mb-5'>
          <div>
            <h2 className='font-semibold text-gray-900'>Education</h2>
            <p className='text-xs text-gray-400 mt-1'>
              Your academic background.
            </p>
          </div>

          <button className='text-sm font-medium text-indigo-600 hover:text-indigo-700'>
            + Add
          </button>
        </div>

        <div className='space-y-4'>
          <div className='border border-gray-100 rounded-lg p-4'>
            <div className='flex justify-between gap-3'>
              <div>
                <h3 className='text-sm font-semibold text-gray-800'>
                  Master of Urban Design
                </h3>
                <p className='text-sm text-gray-500 mt-1'>
                  Iran University of Science and Technology
                </p>
                <p className='text-xs text-gray-400 mt-2'>2018 – 2021</p>
              </div>

              <span className='text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md h-fit'>
                Master
              </span>
            </div>
          </div>

          <div className='border border-gray-100 rounded-lg p-4'>
            <div className='flex justify-between gap-3'>
              <div>
                <h3 className='text-sm font-semibold text-gray-800'>
                  Bachelor of Urban Planning
                </h3>
                <p className='text-sm text-gray-500 mt-1'>
                  University of Art Tehran
                </p>
                <p className='text-xs text-gray-400 mt-2'>2014 – 2018</p>
              </div>

              <span className='text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-md h-fit'>
                Bachelor
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <div className='flex justify-between items-center mb-5'>
          <div>
            <h2 className='font-semibold text-gray-900'>Work Experience</h2>
            <p className='text-xs text-gray-400 mt-1'>
              Your professional experience.
            </p>
          </div>

          <button className='text-sm font-medium text-indigo-600'>+ Add</button>
        </div>

        <div className='border border-gray-100 rounded-lg p-4'>
          <h3 className='text-sm font-semibold text-gray-800'>
            Frontend Developer
          </h3>
          <p className='text-sm text-gray-500 mt-1'>Parsa / Mobix</p>
          <p className='text-xs text-gray-400 mt-2'>2025 – 2026</p>
        </div>

        <div className='border border-gray-100 rounded-lg p-4 mt-3'>
          <h3 className='text-sm font-semibold text-gray-800'>
            Design Engineer
          </h3>
          <p className='text-sm text-gray-500 mt-1'>Nesha Construction Co.</p>
          <p className='text-xs text-gray-400 mt-2'>2021 – Present</p>
        </div>
      </section>

      {/* Skills */}
      <section className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <h2 className='font-semibold text-gray-900'>Technical Skills</h2>

        <p className='text-xs text-gray-400 mt-1 mb-5'>
          Add the skills you want to highlight in your applications.
        </p>

        <div className='flex flex-wrap gap-2'>
          {skills.map((skill) => (
            <span
              key={skill}
              className='inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 text-indigo-700 text-sm'
            >
              {skill}

              <button
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
                className='text-indigo-400 hover:text-red-500'
              >
                ×
              </button>
            </span>
          ))}
        </div>

        <div className='flex gap-2 mt-5'>
          <input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
            placeholder='Add a new skill...'
            className='flex-1 min-w-0 h-10 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
          />

          <button
            onClick={addSkill}
            className='px-4 h-10 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-medium hover:bg-indigo-100'
          >
            Add
          </button>
        </div>
      </section>

      {/* Languages */}
      <section className='bg-white border border-gray-100 rounded-xl p-5 sm:p-6 shadow-sm'>
        <h2 className='font-semibold text-gray-900'>Languages</h2>

        <p className='text-xs text-gray-400 mt-1 mb-5'>
          Your current language proficiency.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              German
            </label>
            <select
              defaultValue='B1'
              className='w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            >
              <option>A1</option>
              <option>A2</option>
              <option>B1</option>
              <option>B2</option>
              <option>C1</option>
              <option>C2</option>
            </select>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              English
            </label>
            <select
              defaultValue='B1'
              className='w-full h-11 px-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-indigo-500'
            >
              <option>A1</option>
              <option>A2</option>
              <option>B1</option>
              <option>B2</option>
              <option>C1</option>
              <option>C2</option>
            </select>
          </div>
        </div>
      </section>

      {/* Save Button */}
      <div className='flex flex-col sm:flex-row justify-end gap-3 pb-6'>
        {saved && (
          <span className='text-sm text-green-600 self-center'>
            Demo: changes marked as saved.
          </span>
        )}

        <button
          onClick={() => setSaved(true)}
          className='px-7 h-11 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition'
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
