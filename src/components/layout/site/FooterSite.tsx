import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className='flex flex-wrap items-center justify-between gap-3 border-t border-white/70 py-3 text-xs text-[#718087]'>
      <p>© 2026 MyAusbildung AI</p>

      <div className='flex items-center gap-5'>
        <Link href='/privacy' className='transition hover:text-[#438BA5]'>
          Privacy
        </Link>

        <Link href='/terms' className='transition hover:text-[#438BA5]'>
          Terms
        </Link>
      </div>
    </footer>
  );
}
