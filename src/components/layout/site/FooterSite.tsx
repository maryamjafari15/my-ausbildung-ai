import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className='w-full'>
      <div className='mx-auto max-w-7xl rounded-t-[32px] border border-white/60 border-b-0 bg-white/25 px-6 py-8 shadow-[0_-8px_40px_rgba(148,163,184,0.08)] backdrop-blur-2xl supports-[backdrop-filter]:bg-white/30 sm:px-10'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between'>
          {/* Brand */}
          <div className='space-y-1'>
            <Link
              href='/'
              className='text-base font-semibold tracking-tight text-[#347FA6] transition hover:text-[#286987]'
            >
              MyAusbildung AI
            </Link>

            <p className='text-xs text-[#87969D]'>
              Your journey to Ausbildung in Germany starts here.
            </p>
          </div>

          {/* Links */}
          <div className='flex items-center gap-6 text-xs font-medium text-[#718087]'>
            <Link
              href='/privacy'
              className='transition-colors hover:text-[#347FA6]'
            >
              Privacy Policy
            </Link>

            <Link
              href='/terms'
              className='transition-colors hover:text-[#347FA6]'
            >
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className='my-6 h-px bg-[#DCE8ED]/70' />

        {/* Copyright */}
        <div className='flex flex-col items-center justify-between gap-2 text-[11px] text-[#9AA8AE] sm:flex-row'>
          <p>© 2026 MyAusbildung AI. All rights reserved.</p>

          <p>Built for your future in Germany.</p>
        </div>
      </div>
    </footer>
  );
}
