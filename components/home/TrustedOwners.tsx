
"use client"

import Link from "next/link"
import { ArrowRight, BadgeCheck, Users } from "lucide-react"
import { Reveal } from "./Reveal"

export default function TrustedOwners() {
  return (
    <section className="bg-[#faf7f4] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#222630] px-7 py-12 sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-24 size-72 rounded-full bg-[#A8D832]/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-[#D7F36A]">
                  <BadgeCheck className="size-4" />
                  Join Our Community
                </span>

                <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Have Equipment Sitting Unused?
                  <span className="text-[#A8D832]">
                    {" "}Put It to Work.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Join Gearloop as an equipment owner, list your equipment,
                  and connect with people who need it.
                </p>

                <Link
                  href="/signUp"
                  className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-[#A8D832] px-6 text-sm font-bold text-[#173F35] transition hover:bg-[#D7F36A]"
                >
                  Become an Owner
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="hidden size-48 place-items-center rounded-full border border-white/10 bg-white/5 lg:grid">
                <Users className="size-24 text-[#A8D832]" strokeWidth={1.2} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
