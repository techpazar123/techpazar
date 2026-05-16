import { Star, Quote } from "lucide-react";
import { reviews } from "@/data/reviews";

/**
 * Yorumlar — Mobile-first
 *
 * Mobilde: Yatay kaydırılabilir kart şeridi (snap)
 * Desktop: 4 sütun grid
 */
export function ReviewsSection() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-xs md:text-sm font-medium text-brand-700 mb-1 md:mb-2">
            Müşterilerimiz ne diyor?
          </p>
          <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
            4.9 / 5 müşteri memnuniyeti
          </h2>
          <div className="mt-2 md:mt-3 inline-flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 md:h-5 md:w-5 text-amber-400"
                fill="currentColor"
              />
            ))}
          </div>
        </div>

        {/* Mobil: yatay scroll, Desktop: grid */}
        <div className="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 lg:gap-5 -mx-4 px-4 md:mx-0 md:px-0 flex md:block overflow-x-auto md:overflow-visible snap-x-mandatory md:snap-none no-scrollbar gap-3 pb-2 md:pb-0">
          {reviews.map((r) => (
            <article
              key={r.id}
              className="snap-start flex-shrink-0 w-[85%] md:w-auto bg-white rounded-xl md:rounded-2xl border border-slate-200 p-4 md:p-5 relative"
            >
              <Quote className="absolute top-3 right-3 h-6 w-6 text-brand-100" />

              {/* Yıldız */}
              <div className="flex items-center gap-0.5 mb-2.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < r.rating ? "text-amber-400" : "text-slate-200"
                    }`}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-sm text-slate-700 leading-relaxed line-clamp-4 mb-4">
                {r.comment}
              </p>

              <div className="pt-3 border-t border-slate-100">
                <p className="font-semibold text-slate-900 text-sm">
                  {r.author}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{r.city}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
