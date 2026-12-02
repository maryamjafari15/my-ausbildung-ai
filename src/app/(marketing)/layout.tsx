
import SiteHeader from "@/components/layout/header-site";
import SiteFooter from "@/components/layout/footer-site";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#EAF3F0]">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C9E5E7]/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-[#D8E9F2]/70 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6">

        <div className="pt-5 sm:pt-7">
          <SiteHeader />
        </div>

        <main className="flex flex-1 flex-col">
          {children}
        </main>

        <SiteFooter />

      </div>
    </div>
  );
}
