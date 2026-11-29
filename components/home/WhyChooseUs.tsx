
"use client"

import {
  BadgeCheck,
  Wallet,
  CalendarDays,
  ShieldCheck,
} from "lucide-react"
import { Reveal } from "./Reveal"

const benefits = [
  {
    icon: Wallet,
    title: "Affordable Rental Prices",
    description:
      "Get the equipment you need at competitive prices without spending a fortune.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Equipment Owners",
    description:
      "Rent confidently from trusted owners with verified profiles and listings.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Rental Periods",
    description:
      "Choose rental durations that work for your schedule and your project.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Easy Payments",
    description:
      "Enjoy a smooth rental experience with a focus on secure transactions.",
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-[#faf7f4] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-[#eaf3df] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#55752a]">
              Why Gearloop
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Equipment Rental, <span className="text-[#A8D832]">Made Easy</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">
              Everything you need for a simple, affordable, and reliable
              equipment rental experience.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <Reveal key={benefit.title} delay={index * 0.12}>
                <div className="h-full rounded-2xl border border-[#efe9e3] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-5 grid size-12 place-items-center rounded-xl bg-[#eaf3df]">
                    <Icon className="size-6 text-[#55752a]" />
                  </div>

                  <h3 className="text-lg font-bold text-ink">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-ink-muted">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
