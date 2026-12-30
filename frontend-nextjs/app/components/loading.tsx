import LandingNavbar from "../../components/landing/LandingNavbar";

export default function ComponentsLoading() {
  return (
    <div className="min-h-screen bg-[#F2F4F8] dark:bg-[#0A0A0D]">
      <LandingNavbar noShadow />
      <div className="flex min-h-[calc(100dvh-66px)]">
        <aside className="hidden md:block w-[288px] md:sticky md:top-[66px] md:h-[calc(100dvh-66px)] shrink-0 border-r border-[#E2E5EC] dark:border-white/10 bg-[#F2F4F8] dark:bg-[#0E0E12] p-4 space-y-5">
          <div className="h-[118px] animate-pulse rounded-xl bg-white dark:bg-[#14141A] border border-[#E2E5EC] dark:border-white/10" />
          <div className="space-y-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-9 animate-pulse rounded-lg bg-[#E5E7EB]/60 dark:bg-white/5"
              />
            ))}
          </div>
        </aside>
        <main className="flex-1 px-5 py-6 sm:px-8">
          <div className="h-9 w-2/3 animate-pulse rounded-lg bg-[#E5E7EB]/70 dark:bg-white/10" />
          <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-[#E5E7EB]/50 dark:bg-white/5" />
          <div className="mt-5 h-12 w-full animate-pulse rounded-xl bg-white dark:bg-[#14141A] border border-[#E2E5EC] dark:border-white/10" />
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-[290px] animate-pulse rounded-[12px] border border-[#E2E5EC] dark:border-white/10 bg-white dark:bg-[#14141A] p-1.5"
              >
                <div className="aspect-[16/10] w-full rounded-[5px] bg-[#E5E7EB] dark:bg-white/10" />
                <div className="mt-3 h-4 w-1/2 rounded bg-[#E5E7EB] dark:bg-white/10" />
                <div className="mt-2 h-3 w-full rounded bg-[#E5E7EB] dark:bg-white/10" />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
