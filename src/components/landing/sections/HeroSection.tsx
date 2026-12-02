import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className='relative isolate flex w-full flex-col items-center overflow-hidden px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-24'>
      {/* Background Decoration */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'
      >
        <div className='absolute left-1/2 top-0 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-[#A9D7F2]/20 blur-[110px] sm:h-[500px] sm:w-[500px]' />

        <div className='absolute right-[-120px] top-40 h-64 w-64 rounded-full bg-[#B9D6D9]/15 blur-[100px]' />
      </div>

      {/* Announcement Badge */}
      <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-[#B9D6D9] bg-white/60 px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#568C99] shadow-sm backdrop-blur-sm sm:text-xs'>
        <Sparkles size={14} />
        YOUR FUTURE STARTS HERE
      </div>

      {/* Main Heading */}
      <h1 className='max-w-4xl text-[38px] font-semibold leading-[1.15] tracking-[-0.04em] text-[#293A43] sm:text-5xl lg:text-[64px]'>
        Your journey to Germany,
        <span className='mt-2 block text-[#438BA5]'>organized with AI.</span>
      </h1>

      {/* Description */}
      <p className='mt-6 max-w-xl text-sm leading-7 text-[#63757B] sm:text-base sm:leading-8'>
        From finding the right Ausbildung to managing your applications and
        preparing for life in Germany — everything you need, all in one place.
      </p>

      {/* CTA Buttons */}
      <div className='mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row'>
        <Link
          href='/sign-up'
          className='group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#398EAC] px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#398EAC]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#317F9C] hover:shadow-xl hover:shadow-[#398EAC]/25 sm:w-auto'
        >
          Get Started Free
          <ArrowRight
            size={16}
            className='transition-transform duration-300 group-hover:translate-x-1'
          />
        </Link>

        <Link
          href='#features'
          className='inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#B9D6D9] bg-white/50 px-7 py-3.5 text-sm font-medium text-[#456A76] transition-all duration-300 hover:border-[#398EAC] hover:bg-white sm:w-auto'
        >
          Explore Features
        </Link>
      </div>

      {/* Trust Note */}
      <div className='mt-6 flex items-center gap-2 text-xs text-[#829197]'>
        <ShieldCheck size={15} className='text-[#6A9D91]' />
        Your journey, organized in one place.
      </div>
    </section>
  );
}
