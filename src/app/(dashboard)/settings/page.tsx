"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Bell,
  Globe,
  Palette,
  GraduationCap,
  MapPin,
  Calendar,
  Save,
  Camera,
  ShieldCheck,
  BriefcaseBusiness,
  ChevronRight,
  Settings as SettingsIcon,
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState({
    fullName: "Maryam Jafari",
    email: "maryam@example.com",
    location: "Tehran, Iran",
    bio: "Aspiring Software Developer",
  });

  const [preferences, setPreferences] = useState({
    language: "English",
    theme: "Light",
    notifications: true,
    emailNotifications: true,
    deadlineReminders: true,
    weeklyReports: false,
  });

  const [ausbildung, setAusbildung] = useState({
    field: "Fachinformatiker für Anwendungsentwicklung",
    city: "Any city in Germany",
    startDate: "2027",
    germanLevel: "B2",
  });

  const tabs = [
    { name: "Profile", icon: <User size={18} /> },
    { name: "Account", icon: <Mail size={18} /> },
    { name: "Preferences", icon: <Palette size={18} /> },
    { name: "Notifications", icon: <Bell size={18} /> },
    { name: "Ausbildung", icon: <GraduationCap size={18} /> },
    { name: "Security", icon: <ShieldCheck size={18} /> },
  ];

  const updateProfile = (key: string, value: string) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const updateAusbildung = (key: string, value: string) => {
    setAusbildung((prev) => ({ ...prev, [key]: value }));
  };

  const togglePreference = (key: string) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className='min-h-screen bg-[#f8fafc] p-4 md:p-8'>
      <div className='mx-auto max-w-7xl space-y-7'>
        {/* Header */}
        <div>
          <h1 className='text-2xl font-bold text-gray-900 md:text-3xl'>
            Settings
          </h1>
          <p className='mt-1 text-sm text-gray-500'>
            Manage your account, preferences and application settings.
          </p>
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]'>
          {/* Sidebar */}
          <div className='h-fit rounded-2xl border border-gray-100 bg-white p-3 shadow-sm'>
            <div className='mb-3 px-3 py-3'>
              <p className='text-xs font-semibold uppercase tracking-wider text-gray-400'>
                General Settings
              </p>
            </div>

            <nav className='flex gap-1 overflow-x-auto lg:flex-col'>
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    activeTab === tab.name
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                  {activeTab === tab.name && (
                    <ChevronRight
                      size={16}
                      className='ml-auto hidden lg:block'
                    />
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className='min-w-0 space-y-6'>
            {/* Profile */}
            {activeTab === "Profile" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Profile Information
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Update your personal information and profile details.
                  </p>
                </div>

                <div className='mb-7 flex items-center gap-4'>
                  <div className='flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700'>
                    MJ
                  </div>

                  <div>
                    <p className='font-semibold text-gray-900'>Profile Photo</p>
                    <p className='mt-1 text-xs text-gray-400'>
                      JPG or PNG. Max size 2MB.
                    </p>
                    <button className='mt-2 flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800'>
                      <Camera size={15} />
                      Change Photo
                    </button>
                  </div>
                </div>

                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      value={profile.fullName}
                      onChange={(e) =>
                        updateProfile("fullName", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      type='email'
                      value={profile.email}
                      onChange={(e) => updateProfile("email", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Location</label>
                    <input
                      value={profile.location}
                      onChange={(e) =>
                        updateProfile("location", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Professional Title</label>
                    <input
                      value={profile.bio}
                      onChange={(e) => updateProfile("bio", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <SaveButton />
              </section>
            )}

            {/* Account */}
            {activeTab === "Account" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Account Settings
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Manage your account information.
                  </p>
                </div>

                <div className='space-y-5'>
                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      value={profile.email}
                      readOnly
                      className={`${inputClass} bg-gray-50`}
                    />
                    <p className='mt-2 text-xs text-gray-400'>
                      Email changes will require verification.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>Account Type</label>
                    <div className='flex items-center justify-between rounded-xl border border-gray-200 p-4'>
                      <div>
                        <p className='text-sm font-semibold text-gray-800'>
                          Personal Account
                        </p>
                        <p className='mt-1 text-xs text-gray-400'>
                          Your personal Ausbildung workspace.
                        </p>
                      </div>
                      <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700'>
                        Free
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Preferences */}
            {activeTab === "Preferences" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Preferences
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Customize your dashboard experience.
                  </p>
                </div>

                <div className='space-y-6'>
                  <div>
                    <label className={labelClass}>
                      <Globe className='mr-2 inline' size={16} />
                      Dashboard Language
                    </label>

                    <select
                      value={preferences.language}
                      onChange={(e) =>
                        setPreferences((prev) => ({
                          ...prev,
                          language: e.target.value,
                        }))
                      }
                      className={inputClass}
                    >
                      <option>English</option>
                      <option>Deutsch</option>
                      <option>فارسی</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      <Palette className='mr-2 inline' size={16} />
                      Appearance
                    </label>

                    <div className='grid grid-cols-2 gap-3'>
                      {["Light", "Dark"].map((theme) => (
                        <button
                          key={theme}
                          onClick={() =>
                            setPreferences((prev) => ({
                              ...prev,
                              theme,
                            }))
                          }
                          className={`rounded-xl border p-4 text-sm font-medium transition ${
                            preferences.theme === theme
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-gray-200 text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Notifications */}
            {activeTab === "Notifications" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Notifications
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Choose which notifications you want to receive.
                  </p>
                </div>

                <div className='space-y-5'>
                  <ToggleRow
                    title='Push Notifications'
                    description='Receive notifications inside the dashboard.'
                    checked={preferences.notifications}
                    onChange={() => togglePreference("notifications")}
                  />

                  <ToggleRow
                    title='Email Notifications'
                    description='Receive important updates by email.'
                    checked={preferences.emailNotifications}
                    onChange={() => togglePreference("emailNotifications")}
                  />

                  <ToggleRow
                    title='Deadline Reminders'
                    description='Get reminders before application deadlines.'
                    checked={preferences.deadlineReminders}
                    onChange={() => togglePreference("deadlineReminders")}
                  />

                  <ToggleRow
                    title='Weekly Reports'
                    description='Receive a weekly summary of your progress.'
                    checked={preferences.weeklyReports}
                    onChange={() => togglePreference("weeklyReports")}
                  />
                </div>
              </section>
            )}

            {/* Ausbildung */}
            {activeTab === "Ausbildung" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Ausbildung Preferences
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Define your preferred Ausbildung opportunities.
                  </p>
                </div>

                <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                  <div className='md:col-span-2'>
                    <label className={labelClass}>
                      <BriefcaseBusiness className='mr-2 inline' size={16} />
                      Preferred Field
                    </label>

                    <select
                      value={ausbildung.field}
                      onChange={(e) =>
                        updateAusbildung("field", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>
                        Fachinformatiker für Anwendungsentwicklung
                      </option>
                      <option>Fachinformatiker für Systemintegration</option>
                      <option>
                        Fachinformatiker für Daten- und Prozessanalyse
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>
                      <MapPin className='mr-2 inline' size={16} />
                      Preferred Location
                    </label>

                    <input
                      value={ausbildung.city}
                      onChange={(e) => updateAusbildung("city", e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      <Calendar className='mr-2 inline' size={16} />
                      Preferred Start Year
                    </label>

                    <select
                      value={ausbildung.startDate}
                      onChange={(e) =>
                        updateAusbildung("startDate", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option value='2026'>2026</option>
                      <option value='2027'>2027</option>
                      <option value='2028'>2028</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>German Language Level</label>

                    <select
                      value={ausbildung.germanLevel}
                      onChange={(e) =>
                        updateAusbildung("germanLevel", e.target.value)
                      }
                      className={inputClass}
                    >
                      <option>A1</option>
                      <option>A2</option>
                      <option>B1</option>
                      <option>B2</option>
                      <option>C1</option>
                    </select>
                  </div>
                </div>

                <SaveButton />
              </section>
            )}

            {/* Security */}
            {activeTab === "Security" && (
              <section className='rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-7'>
                <div className='mb-6 border-b border-gray-100 pb-5'>
                  <h2 className='text-lg font-semibold text-gray-900'>
                    Security
                  </h2>
                  <p className='mt-1 text-sm text-gray-500'>
                    Manage your password and account security.
                  </p>
                </div>

                <div className='space-y-5'>
                  <div>
                    <label className={labelClass}>Current Password</label>
                    <input
                      type='password'
                      placeholder='Enter current password'
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>New Password</label>
                    <input
                      type='password'
                      placeholder='Enter new password'
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Confirm New Password</label>
                    <input
                      type='password'
                      placeholder='Confirm new password'
                      className={inputClass}
                    />
                  </div>
                </div>

                <SaveButton />
              </section>
            )}

            {/* Footer Note */}
            <div className='flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4'>
              <SettingsIcon
                size={18}
                className='mt-0.5 shrink-0 text-blue-600'
              />
              <div>
                <p className='text-sm font-medium text-blue-800'>
                  Your settings are personal.
                </p>
                <p className='mt-1 text-xs leading-5 text-blue-700'>
                  Changes in this demo are temporary and will reset when you
                  refresh the page. Database integration will be added later.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SaveButton() {
  return (
    <div className='mt-7 flex justify-end border-t border-gray-100 pt-5'>
      <button
        type='button'
        className='flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700'
      >
        <Save size={17} />
        Save Changes
      </button>
    </div>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className='flex items-center justify-between gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0'>
      <div>
        <p className='text-sm font-medium text-gray-800'>{title}</p>
        <p className='mt-1 text-xs text-gray-400'>{description}</p>
      </div>

      <button
        type='button'
        role='switch'
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-gray-200"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}
