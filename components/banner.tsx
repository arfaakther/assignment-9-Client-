"use client"

import Link from "next/link"
import { useState } from "react"
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Drill,
  MapPin,
  PartyPopper,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Tent,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"

const slides = [
  {
    id: "tools",
    eyebrow: "Rent smarter, build faster",
    title: "The right gear for",
    accent: "every job.",
    description:
      "From drills and saws to generators and lifts — book trusted equipment from local owners in minutes.",
    icon: Drill,
    category: "Power tools",
    availability: "500+ tools ready",
    chips: [
      { icon: ShieldCheck, label: "Verified owners" },
      { icon: CalendarCheck, label: "Flexible dates" },
    ],
  },
  {
    id: "events",
    eyebrow: "Set the scene, skip the cost",
    title: "Everything for your",
    accent: "next event.",
    description:
      "Sound systems, lighting, projectors and party essentials — rented by the day from people nearby.",
    icon: PartyPopper,
    category: "Event gear",
    availability: "Same-day pickup",
    chips: [
      { icon: Sparkles, label: "Event-ready kit" },
      { icon: Star, label: "4.9 rated gear" },
    ],
  },
  {
    id: "outdoor",
    eyebrow: "Pack light, go further",
    title: "Adventure starts with",
    accent: "the right kit.",
    description:
      "Tents, bikes, cameras and camping gear — get outfitted for your next trip without buying it all.",
    icon: Tent,
    category: "Outdoor & travel",
    availability: "Weekend-ready",
    chips: [
      { icon: MapPin, label: "Local pickups" },
      { icon: CalendarCheck, label: "Book by the day" },
    ],
  },
] as const

export function Banner() {
  const [activeIndex, setActiveIndex] = useState(0)
  const slide = slides[activeIndex]

  return (
    <section className="relative overflow-hidden bg-[#173F35] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 size-[30rem] rounded-full bg-[#D7F36A]/15 blur-3xl" />
        <div className="absolute -right-40 bottom-0 size-[34rem] rounded-full bg-[#A8D832]/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 px-5 py-16 sm:px-8 xl:grid-cols-[1.05fr_0.95fr] xl:gap-12 xl:py-20">
        <div className="max-w-xl">
          <div aria-live="polite">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D7F36A]/25 bg-[#D7F36A]/10 px-3.5 py-1.5">
              <Zap className="size-3.5 fill-[#D7F36A] text-[#D7F36A]" />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#D7F36A] uppercase">
                {slide.eyebrow}
              </span>
            </div>

            <h1
              key={`title-${slide.id}`}
              className="mt-6 animate-in text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-white duration-500 fade-in slide-in-from-bottom-2 sm:text-5xl xl:text-6xl"
            >
              {slide.title}{" "}
              <span className="text-[#D7F36A]">{slide.accent}</span>
            </h1>

            <p
              key={`description-${slide.id}`}
              className="mt-5 max-w-lg animate-in text-base leading-relaxed text-white/70 duration-500 fade-in slide-in-from-bottom-2 sm:text-lg"
            >
              {slide.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#equipment"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-[#D7F36A] px-6 text-sm font-bold text-[#173F35] shadow-[0_14px_30px_-14px_rgba(215,243,106,0.9)] transition-colors hover:bg-[#E4FA8F]"
            >
              Browse all equipment
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10"
            >
              <span className="grid size-6 place-items-center rounded-full bg-white/10">
                <Play className="size-3 fill-white text-white" />
              </span>
              How it works
            </Link>
          </div>

          <div
            role="group"
            aria-label="Choose a banner slide"
            className="mt-8 flex items-center gap-2"
          >
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${item.category} slide`}
                aria-current={index === activeIndex}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  index === activeIndex
                    ? "w-8 bg-[#D7F36A]"
                    : "w-2.5 bg-white/25 hover:bg-white/40"
                )}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-6">
            <Stat value="2.4k+" label="Rentals booked" />
            <span aria-hidden className="h-8 w-px bg-white/10" />
            <Stat value="500+" label="Gear listings" />
            <span aria-hidden className="h-8 w-px bg-white/10" />
            <div>
              <p className="flex items-center gap-1.5 text-xl font-extrabold text-white">
                4.9
                <Star className="size-4 fill-[#D7F36A] text-[#D7F36A]" />
              </p>
              <p className="text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                Average rating
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] xl:justify-self-end">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.75rem] bg-[#D7F36A]/20 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#E9F9A8] via-[#D7F36A] to-[#A8D832] p-4 shadow-[0_35px_80px_-35px_rgba(0,0,0,0.7)] sm:p-5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "radial-gradient(#173F35 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#173F35] px-3 py-1.5 text-[11px] font-semibold text-[#D7F36A]">
                <Sparkles className="size-3" />
                {slide.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 text-[11px] font-bold text-[#173F35] backdrop-blur">
                <span className="size-1.5 rounded-full bg-[#5F7A15]" />
                {slide.availability}
              </span>
            </div>

            <div className="relative mt-4 grid aspect-[4/3] place-items-center overflow-hidden rounded-[1.5rem] bg-[#173F35]">
              <div
                aria-hidden
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #D7F36A 1px, transparent 1px), linear-gradient(to bottom, #D7F36A 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <div
                aria-hidden
                className="absolute size-44 rounded-full border border-[#D7F36A]/20 sm:size-52"
              />
              <div
                aria-hidden
                className="absolute size-64 rounded-full border border-[#D7F36A]/10 sm:size-72"
              />
              <div
                aria-hidden
                className="absolute size-32 rounded-full bg-[#D7F36A]/10 blur-xl sm:size-40"
              />
              <slide.icon
                key={slide.id}
                className="relative size-24 animate-in text-[#D7F36A] duration-500 zoom-in-75 sm:size-28"
                strokeWidth={1.4}
              />
              <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#D7F36A] px-2.5 py-1 text-[10px] font-bold text-[#173F35]">
                <span className="size-1.5 rounded-full bg-[#173F35]" />
                Available to rent
              </span>
            </div>

            <div className="relative mt-4 grid grid-cols-2 gap-2">
              {slide.chips.map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-center gap-2 rounded-xl bg-white/75 px-3 py-2.5 backdrop-blur"
                >
                  <chip.icon className="size-4 shrink-0 text-[#173F35]" />
                  <span className="truncate text-[11px] font-semibold text-[#173F35]">
                    {chip.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute top-20 -left-5 hidden items-center gap-2.5 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] sm:flex">
            <span className="grid size-9 place-items-center rounded-full bg-[#F3F9DF]">
              <Star className="size-4 fill-[#A8D832] text-[#A8D832]" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#173F35]">4.9 / 5</p>
              <p className="text-[10px] text-[#4A4038]/70">from 1.2k renters</p>
            </div>
          </div>

          <div className="absolute -right-4 bottom-36 hidden items-center gap-2.5 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] sm:flex">
            <span className="grid size-9 place-items-center rounded-full bg-[#F3F9DF]">
              <Clock className="size-4 text-[#5F7A15]" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#173F35]">
                Book in minutes
              </p>
              <p className="text-[10px] text-[#4A4038]/70">No paperwork</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="text-xl font-extrabold text-white">{value}</p>
      <p className="text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase">
        {label}
      </p>
    </div>
  )
}
