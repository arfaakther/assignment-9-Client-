
import OwnerSidebar from "@/components/dashboard/OwnerSidebar"
import { SiteHeader } from "@/components/site-header"

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#faf7f3]">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-medium text-[#78934e]">
            GEARLOOP OWNER SPACE
          </p>
          <h1 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
            Owner Dashboard
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Manage your equipment listings and customer rentals.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[256px_minmax(0,1fr)]">
          <OwnerSidebar />
          <section className="min-w-0">{children}</section>
        </div>
      </main>
    </div>
  )
}
