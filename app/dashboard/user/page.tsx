
import Link from "next/link"
import {
  CalendarCheck,
  Heart,
  Wallet,
  ArrowRight,
  Clock3,
  PackageCheck,
} from "lucide-react"

const stats = [
  { label: "Total Rentals", value: "0", icon: CalendarCheck },
  { label: "Favorite Items", value: "0", icon: Heart },
  { label: "Total Spent", value: "৳0", icon: Wallet },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl bg-[#26382b] p-6 text-white sm:p-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#d7f36a]">
            WELCOME TO YOUR DASHBOARD
          </p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
            Make every project easier with Gearloop.
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Keep track of your equipment rentals and find the tools you need
            for your next project.
          </p>
          <Link
            href="/equipment"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-5 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b]"
          >
            Explore Equipment <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-[#e7e1db] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-muted">{label}</p>
              <span className="grid size-10 place-items-center rounded-xl bg-[#eaf3df] text-[#55752a]">
                <Icon size={19} />
              </span>
            </div>
            <p className="mt-5 text-3xl font-bold text-ink">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-ink">Recent Rentals</h3>
            <Link
              href="/dashboard/my-rentals"
              className="text-sm font-semibold text-[#668b36] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-5 rounded-xl bg-[#faf7f3] px-4 py-10 text-center">
            <PackageCheck className="mx-auto text-[#8b9b7a]" size={30} />
            <p className="mt-3 text-sm font-semibold text-ink">
              No rentals yet
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Your equipment bookings will appear here.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <h3 className="font-bold text-ink">Quick Actions</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/equipment"
              className="rounded-xl border border-[#e7e1db] p-4 text-center text-sm font-semibold text-ink transition hover:border-[#a8c875] hover:bg-[#f7faef]"
            >
              <PackageCheck className="mx-auto mb-2 text-[#668b36]" />
              Browse Equipment
            </Link>
            <Link
              href="/dashboard/favorites"
              className="rounded-xl border border-[#e7e1db] p-4 text-center text-sm font-semibold text-ink transition hover:border-[#a8c875] hover:bg-[#f7faef]"
            >
              <Heart className="mx-auto mb-2 text-[#668b36]" />
              My Favorites
            </Link>
            <Link
              href="/dashboard/my-rentals"
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#eaf3df] p-4 text-sm font-semibold text-[#456b25] transition hover:bg-[#dfeccd]"
            >
              <Clock3 size={17} /> Manage My Rentals
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
