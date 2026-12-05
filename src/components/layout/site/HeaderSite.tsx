import Link from "next/link";
import { GraduationCap, ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Product", href: "#product-overview" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "AI Assistant", href: "#ai-assistant" },
];

export default function SiteHeader() {
  return (
    <header className='sticky top-0  z-50 w-full pt-5 sm:pt-7'>
      {" "}
      <nav className='flex items-center justify-between rounded-full border border-white/70 bg-white/65 px-4 py-3 shadow-sm backdrop-blur-xl sm:px-6'>
        {/* Logo */}
        <Link href='/' className='flex items-center gap-2 shrink-0'>
          <div className='flex h-9 w-9 items-center justify-center rounded-xl bg-[#E5F1F5]'>
            <GraduationCap size={22} className='text-[#438BA5]' />
          </div>

          <span className='text-base font-semibold tracking-tight text-[#293A43]'>
            MyAusbildung <span className='text-[#438BA5]'>AI</span>
          </span>
        </Link>

        {/* Navigation */}
        <div className='hidden items-center gap-7 lg:flex'>
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className='text-sm font-medium text-[#58666C] transition-colors hover:text-[#438BA5]'
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Authentication */}
        <div className='flex shrink-0 items-center gap-2'>
          <Link
            href='/sign-in'
            className='rounded-full px-4 py-2 text-sm font-medium text-[#40545D] transition hover:bg-white'
          >
            Sign in
          </Link>

          <Link
            href='/sign-up'
            className='flex items-center gap-1 rounded-full bg-[#398EAC] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#317F9C]'
          >
            Sign up
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
