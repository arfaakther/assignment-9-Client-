
"use client"

import { Star, Quote } from "lucide-react"
import { Reveal } from "./Reveal"

const reviews = [
  {
    name: "Rahim Ahmed",
    role: "Construction Contractor",
    rating: 5,
    comment:
      "Gearloop made finding construction equipment so easy. The rental process was smooth, and the pricing was reasonable.",
    initials: "RA",
  },
  {
    name: "Nusrat Jahan",
    role: "Small Business Owner",
    rating: 5,
    comment:
      "I found exactly the equipment I needed without buying expensive tools. Great platform and very easy to use!",
    initials: "NJ",
  },
  {
    name: "Tanvir Hasan",
    role: "Photographer",
    rating: 4,
    comment:
      "The flexible rental options helped me get photography equipment for my projects. I would definitely recommend Gearloop.",
    initials: "TH",
  },
  {
    name: "Sadia Islam",
    role: "Event Organizer",
    rating: 5,
    comment:
      "A convenient way to rent equipment from trusted owners. It saved me both time and money.",
    initials: "SI",
  },
]

export default function CustomerReviews() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-[#eaf3df] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#55752a]">
              Testimonials
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              What Our Customers Say
            </h2>

            <p className="mt-4 text-sm leading-7 text-ink-muted sm:text-base">
              Real experiences from people who make their work easier with
              Gearloop.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.12}>
              <article className="h-full rounded-2xl border border-[#efe9e3] bg-[#faf7f4] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Quote className="mb-5 size-8 text-[#A8D832]" />

                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < review.rating
                          ? "fill-[#F5B942] text-[#F5B942]"
                          : "text-[#ded8d1]"
                      }`}
                    />
                  ))}
                </div>

                <p className="min-h-[120px] text-sm leading-7 text-ink-muted">
                  "{review.comment}"
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#e9e1d9] pt-5">
                  <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf3df] text-sm font-bold text-[#55752a]">
                    {review.initials}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      {review.name}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      {review.role}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
