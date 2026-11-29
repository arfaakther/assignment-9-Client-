
"use client"

import {
  Search,
  ClipboardCheck,
  Truck,
  CheckCircle2,
} from "lucide-react"
import { Reveal } from "./Reveal"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Find Equipment",
    description:
      "Browse available equipment and find the right tools for your needs.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Send a Rental Request",
    description:
      "Choose your rental period and send a request to the equipment owner.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Get Your Equipment",
    description:
      "Coordinate with the owner and collect or receive your equipment.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Complete Your Rental",
    description:
      "Use the equipment and complete the rental according to your agreement.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-[#eaf3df] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#55752a]">
              Simple Process
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              How Gearloop Works
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink-muted">
              Renting equipment has never been easier. Just follow these
              four simple steps.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <Reveal key={step.number} delay={index * 0.12}>
                <div className="relative text-center">
                  <div className="relative mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-[#eaf3df]">
                    <Icon className="size-7 text-[#55752a]" />

                    <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-[#A8D832] text-xs font-extrabold text-[#173F35]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-ink">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-ink-muted">
                    {step.description}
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
