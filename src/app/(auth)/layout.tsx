import Link from "next/link";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  subtitle?: string;
}

export default function AuthLayout({
  children,
  subtitle = "Your journey to Germany starts here.",
}: AuthLayoutProps) {
  return (
    <main className='min-h-screen bg-[#f5f6fa] flex items-center justify-center p-4 sm:p-6'>
      <div className='w-full max-w-6xl min-h-[680px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2'>
        {/* Left Side - Form */}
        <div className='flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16'>
          <Link href='/' className='inline-flex items-center gap-2 mb-12'>
            <div className='w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg'>
              M
            </div>
            <span className='text-xl font-bold text-gray-900'>
              MyAusbildung <span className='text-indigo-600'>AI</span>
            </span>
          </Link>

          <div className='w-full max-w-md mx-auto'>{children}</div>

          <p className='text-xs text-gray-400 mt-12 text-center'>
            © 2026 MyAusbildung AI. All rights reserved.
          </p>
        </div>

        {/* Right Side - Image Placeholder */}
        <div className='hidden lg:flex relative bg-[#eef0fa] items-center justify-center p-10'>
          <div className='w-full h-full rounded-xl border border-dashed border-indigo-200/70 flex items-center justify-center'>
            {/* Image will be added here later */}
          </div>

          <div className='absolute bottom-10 left-10 right-10 rounded-xl bg-white/70 backdrop-blur-sm border border-white p-5'>
            <p className='text-xs text-indigo-600 font-semibold mb-2'>
              YOUR FUTURE STARTS HERE
            </p>

            <h3 className='text-lg font-semibold text-gray-800'>{subtitle}</h3>

            <p className='text-sm text-gray-500 mt-2'>
              Organize your applications, manage your documents and take the
              next step toward your future.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
