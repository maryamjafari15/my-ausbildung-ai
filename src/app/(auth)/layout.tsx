import Link from "next/link";
import { ReactNode } from "react";
import Image from "next/image";

interface AuthLayoutProps {
  children: ReactNode;
  subtitle?: string;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className='min-h-screen w-full grid grid-cols-1 lg:grid-cols-[2fr_1fr]'>
      {/* Form Section - 2/3 */}
      <section className='flex min-h-screen flex-col justify-between bg-[#FAF9F6] px-6 py-6 sm:px-6 lg:px-10 xl:px-12'>
        <Link href='/' className='mb-12 inline-flex items-center gap-2'>
          <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[#DCEEF7] text-lg font-bold text-[#347FA6]'>
            M
          </div>

          <span className='text-xl font-bold text-[#344054]'>
            MyAusbildung
            <span className='text-[#347FA6]'> AI</span>
          </span>
        </Link>

        <div className='mx-auto w-full max-w-md'>{children}</div>

        <p className='mt-12 text-center text-xs text-[#9AA1A9]'>
          © 2026 MyAusbildung AI. All rights reserved.
        </p>
      </section>

      {/* Visual Section */}
      <section className='relative hidden min-h-screen overflow-hidden lg:block'>
        {/* Background Image */}
        <Image
          src='/assets/authPage/auth-bg-picture.jpg'
          alt='MyAusbildung background'
          fill
          priority
          sizes='33vw'
          className='object-cover object-center'
        />
      </section>
    </main>
  );
}
