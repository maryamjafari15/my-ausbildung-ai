import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className='flex flex-1 flex-col'>
      {/* Hero */}
      <section className='flex flex-col items-center pt-12 text-center sm:pt-16 lg:pt-20'>
        <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-[#B9D6D9] bg-white/50 px-4 py-2 text-xs font-medium text-[#568C99]'>
          <Sparkles size={14} />
          YOUR FUTURE STARTS HERE
        </div>

        <h1 className='max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight text-[#293A43] sm:text-5xl lg:text-[60px]'>
          Your journey to Germany,
          <span className='mt-2 block text-[#438BA5]'>organized with AI.</span>
        </h1>

        <p className='mt-6 max-w-xl text-sm leading-7 text-[#63757B] sm:text-base'>
          Manage your Ausbildung applications, organize your documents, and plan
          your immigration journey — all in one place.
        </p>

        <Link
          href='#features'
          className='mt-8 inline-flex items-center gap-2 rounded-full bg-[#398EAC] px-7 py-3 text-sm font-medium text-white shadow-lg shadow-[#398EAC]/20 transition hover:-translate-y-0.5 hover:bg-[#317F9C]'
        >
          Explore Features
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* Future Image / Video Section */}
      <section
        id='features'
        className='mx-auto mt-10 min-h-[260px] w-full max-w-5xl flex-1 sm:mt-12 lg:min-h-[300px]'
      >
        {/* Image or video will be added here later */}
      </section>
    </div>
  );
}
