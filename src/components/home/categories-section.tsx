import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { categories } from "@/data/categories";

/**
 * Kategoriler — Mobile-first
 *
 * Mobilde: 2 sütunlu grid, kompakt kart tasarımı
 * Desktop: 4 sütun
 */
export function CategoriesSection() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container">
        <div className="flex items-end justify-between mb-6 md:mb-10">
          <div>
            <p className="text-xs md:text-sm font-medium text-brand-700 mb-1 md:mb-2">
              Kategorilere göz at
            </p>
            <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
              Ne arıyorsun?
            </h2>
          </div>
          <Link
            href="/urunler"
            className="text-xs md:text-sm font-medium text-brand-700 hover:text-brand-900 whitespace-nowrap"
          >
            Tümü →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-4">
          {categories.map((cat) => {
            const Icon =
              (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[
                cat.icon
              ] || LucideIcons.Package;
            return (
              <Link
                key={cat.slug}
                href={`/urunler?kategori=${cat.slug}`}
                className="group relative bg-white rounded-xl md:rounded-2xl p-3 md:p-6 border border-slate-200 active:border-brand-300 hover:border-brand-300 hover:shadow-soft transition-all overflow-hidden active:scale-[0.98]"
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="h-10 w-10 md:h-11 md:w-11 rounded-lg md:rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-slate-900 mt-2.5 md:mt-4 text-xs md:text-base leading-tight">
                    {cat.name}
                  </h3>
                  <p className="hidden md:block text-xs text-slate-500 mt-1 line-clamp-1">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
