import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Sparkles,
} from "lucide-react";

export default function ProductOverview() {
  return (
    <section
      id='product-overview'
      className='relative w-full overflow-hidden px-5 pb-20 pt-6 sm:px-8 sm:pb-24 lg:pb-28'
    >
      {/* Background Decoration */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 -z-10'
      >
        <div className='absolute left-1/2 top-20 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#A9D7F2]/15 blur-[130px]' />
      </div>

      <div className='relative mx-auto max-w-6xl'>
        {/* Product Preview */}
        <div className='relative mx-auto max-w-5xl'>
          {/* Main Preview Card */}
          <div className='relative overflow-hidden rounded-2xl border border-[#DCE5E3] bg-white/80 shadow-[0_25px_80px_rgba(54,111,130,0.10)] backdrop-blur-sm sm:rounded-3xl'>
            {/* Browser Header */}
            <div className='flex h-12 items-center justify-between border-b border-[#E8EEEC] bg-[#FAFBFA] px-4 sm:h-14 sm:px-6'>
              <div className='flex items-center gap-1.5'>
                <span className='h-2.5 w-2.5 rounded-full bg-[#F0A59A]' />
                <span className='h-2.5 w-2.5 rounded-full bg-[#E8CA83]' />
                <span className='h-2.5 w-2.5 rounded-full bg-[#9CC9AF]' />
              </div>

              <div className='flex h-7 w-40 items-center justify-center rounded-md border border-[#E8EEEC] bg-white sm:w-64'>
                <span className='text-[9px] text-[#9AA8A8] sm:text-[10px]'>
                  myausbildung.ai
                </span>
              </div>

              <div className='w-10 sm:w-16' />
            </div>

            {/* Placeholder Content */}
            <div className='relative flex min-h-[240px] flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#F7FAF8] via-[#F0F7F8] to-[#EAF4F7] px-5 py-12 sm:min-h-[400px] sm:py-16'>
              {/* Decorative Shapes */}
              <div className='absolute left-[12%] top-[15%] h-20 w-20 rounded-full border border-[#A9D7F2]/40 sm:h-32 sm:w-32' />

              <div className='absolute bottom-[12%] right-[10%] h-24 w-24 rounded-full border border-[#A9D7F2]/40 sm:h-40 sm:w-40' />

              <div className='relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9E1E8] bg-white/80 text-[#398EAC] shadow-sm sm:h-16 sm:w-16'>
                <Sparkles size={26} />
              </div>

              <div className='relative max-w-sm text-center'>
                <h3 className='text-base font-semibold text-[#293A43] sm:text-xl'>
                  Your Ausbildung Journey
                </h3>

                <p className='mt-2 text-xs leading-6 text-[#71838A] sm:text-sm'>
                  Your personalized workspace preview will appear here.
                  We&apos;re building something great.
                </p>
              </div>

              <div className='relative rounded-full border border-[#C9E1E8] bg-white/70 px-4 py-2'>
                <span className='text-[10px] font-medium tracking-wide text-[#568C99]'>
                  PRODUCT PREVIEW
                </span>
              </div>
            </div>
          </div>

          {/* Floating Card - Applications */}
          <div className='absolute -left-2 top-[18%] hidden w-52 rounded-2xl border border-[#E4EBE8] bg-white p-4 shadow-[0_12px_40px_rgba(41,58,67,0.08)] md:block lg:-left-16'>
            <div className='flex items-center justify-between'>
              <span className='text-xs font-semibold text-[#293A43]'>
                Applications
              </span>

              <ArrowUpRight size={15} className='text-[#398EAC]' />
            </div>

            <div className='mt-4 flex items-end justify-between'>
              <span className='text-3xl font-semibold text-[#293A43]'>12</span>

              <span className='mb-1 rounded-full bg-[#EAF5EF] px-2 py-1 text-[9px] font-medium text-[#61977C]'>
                In progress
              </span>
            </div>

            <div className='mt-3 h-1.5 overflow-hidden rounded-full bg-[#EDF1EF]'>
              <div className='h-full w-[65%] rounded-full bg-[#398EAC]' />
            </div>

            <p className='mt-2 text-[10px] text-[#94A2A3]'>
              Your applications at a glance
            </p>
          </div>

          {/* Floating Card - Tasks */}
          <div className='absolute -right-2 bottom-[12%] hidden w-56 rounded-2xl border border-[#E4EBE8] bg-white p-4 shadow-[0_12px_40px_rgba(41,58,67,0.08)] md:block lg:-right-16'>
            <div className='flex items-center gap-2'>
              <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF6F8] text-[#398EAC]'>
                <CalendarDays size={16} />
              </div>

              <div>
                <p className='text-xs font-semibold text-[#293A43]'>
                  Upcoming Tasks
                </p>
                <p className='text-[10px] text-[#94A2A3]'>Stay on track</p>
              </div>
            </div>

            <div className='mt-4 space-y-3'>
              <div className='flex items-center gap-2'>
                <CheckCircle2 size={15} className='text-[#76A78B]' />
                <span className='text-[10px] text-[#71838A]'>Prepare CV</span>
              </div>

              <div className='flex items-center gap-2'>
                <Clock3 size={15} className='text-[#D2A65C]' />
                <span className='text-[10px] text-[#71838A]'>
                  Submit application
                </span>
              </div>

              <div className='flex items-center gap-2'>
                <FileText size={15} className='text-[#398EAC]' />
                <span className='text-[10px] text-[#71838A]'>
                  Upload documents
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
