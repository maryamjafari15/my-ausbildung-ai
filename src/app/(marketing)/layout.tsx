
import SiteHeader from "@/components/layout/site/HeaderSite";
import SiteFooter from "@/components/layout/site/FooterSite";
import "./marketing.css";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="marketing-background relative flex min-h-dvh flex-col overflow-hidden">

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6">

        {/* Header */}
        <div className="pt-5 sm:pt-7">
          <SiteHeader />
        </div>

        {/* Page Content */}
        <main className="flex flex-1 flex-col">
          {children}
        </main>

        {/* Footer */}
        <SiteFooter />

      </div>
    </div>
  );
}
