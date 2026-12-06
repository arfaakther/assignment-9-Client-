
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Package,
  Rocket,
} from "lucide-react"

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "/equipments" },
  { label: "About Us", href: "/#about" },
 { 
  label: "Contact Us",
  href: "https://mail.google.com/mail/?view=cm&fs=1&to=hello@gearloop.com&su=Contact%20GearLoop"
},
  { label: "How It Works", href: "/#how-it-works" },
]

const rentalLinks = [
  { label: "Power Tools", href: "/equipments?category=Power%20Tools" },
  { label: "Event Gear", href: "/equipments?category=Event%20Equipment" },
  { label: "Outdoor & Travel", href: "/equipments?category=Outdoor%20%26%20Travel" },
  { label: "Electronics", href: "/equipments?category=Electronics" },
  { label: "Camera & AV", href: "/equipments?category=Audio%20%26%20Video" },
]
const socials = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "X", href: "#", Icon: XIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedInIcon },
  { label: "YouTube", href: "#", Icon: YouTubeIcon },
] as const

export function Footer() {
  return (
    <footer id="footer">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-12 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#D7F36A] p-6 shadow-[0_24px_60px_-30px_rgba(23,63,53,0.5)] sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-[#173F35]/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 left-1/3 size-56 rounded-full bg-white/40 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#173F35] shadow-[0_10px_20px_-10px_rgba(23,63,53,0.8)]">
                <Rocket className="size-6 text-[#D7F36A]" strokeWidth={2} />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#173F35]/60 uppercase">
                  Ready when you are
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#173F35] sm:text-3xl">
                  Ready to rent? Let&apos;s get started.
                </h2>
                <p className="mt-1.5 max-w-lg text-sm text-[#173F35]/70">
                  Find the perfect gear for your next project — from power tools
                  to party essentials.
                </p>
              </div>
            </div>

            <Link
              href="/equipments"
              className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-[#173F35] px-6 text-sm font-bold text-white transition-colors hover:bg-[#24574A]"
            >
              Browse equipment
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[#173F35]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full bg-[#D7F36A]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1320px] px-5 pt-14 pb-10 sm:px-8 sm:pt-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-12">
            <div className="max-w-sm">
              <Link
                href="/"
                aria-label="Gearloop home"
                className="inline-flex items-center gap-2.5"
              >
                <span className="grid size-11 place-items-center rounded-[13px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832] shadow-[0_6px_14px_-6px_rgba(168,216,50,0.6)]">
                  <Package
                    className="size-[22px] text-[#173F35]"
                    strokeWidth={2.4}
                  />
                </span>
                <span className="text-[26px] leading-none font-extrabold tracking-[-0.02em] text-white">
                  Gear<span className="text-[#D7F36A]">loop</span>
                </span>
              </Link>

              <p className="mt-5 text-sm font-semibold text-[#D7F36A]">
                Rent smart. Work better.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Gearloop connects you with quality tools, event gear, and
                outdoor equipment from trusted local owners.
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-white/60">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@gearloop.com&su=Contact%20GearLoop"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#D7F36A]"
                >
                  <Mail className="size-4 shrink-0 text-[#D7F36A]" />
                  hello@gearloop.com
                </a>
                <p className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-[#D7F36A]" />
                  Local pickups, nationwide gear
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#D7F36A] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-[#D7F36A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#D7F36A] uppercase">
                Rentals
              </h3>
              <ul className="mt-4 space-y-3">
                {rentalLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-[#D7F36A]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#D7F36A] uppercase">
                Stay connected
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                Follow Gearloop for new gear, local drops, and rental tips.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="grid size-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#D7F36A] hover:bg-[#D7F36A] hover:text-[#173F35]"
                  >
                    <social.Icon className="size-4" />
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs font-semibold text-white">
                  Owner support
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Questions about listing your gear?
                </p>
                <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@gearloopOwner.com&su=Owner%20Support"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D7F36A] transition-colors hover:text-white"
>
  Talk to us
  <ArrowUpRight className="size-3.5" />
</a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>© {new Date().getFullYear()} Gearloop. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="transition-colors hover:text-white"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.6 1.7-1.6H16.7V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H7.5v3h2.7V21h3.3Z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
      className={className}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-6.1L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.5 5.5L17.5 3Zm-1.1 16.1h1.8L7.6 4.8H5.7l10.7 14.3Z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M6.5 8.5H3.8V21h2.7V8.5ZM5.1 3a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM21 13.9c0-3.3-1.8-4.9-4.1-4.9-1.9 0-2.7 1-3.2 1.8V8.5H11c.1.8 0 12.5 0 12.5h2.7v-6.9c0-.4 0-.8.1-1.1.3-.7.9-1.4 1.9-1.4 1.3 0 1.9 1 1.9 2.5V21H21v-7.1Z" />
    </svg>
  )
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  )
}
