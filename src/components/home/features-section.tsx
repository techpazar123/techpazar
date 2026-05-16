import {
  Truck,
  ShieldCheck,
  Headphones,
  BadgePercent,
  LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/lib/config";

const iconMap: Record<string, LucideIcon> = {
  Truck,
  ShieldCheck,
  Headphones,
  BadgePercent,
};

/**
 * Avantajlar — Mobile-first
 *
 * Mobilde: 2 sütun, daha kompakt
 * Desktop: 4 sütun
 */
export function FeaturesSection() {
  return (
    <section className="py-8 md:py-16 lg:py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {siteConfig.features.map((feature) => {
            const Icon = iconMap[feature.icon] || ShieldCheck;
            return (
              <div
                key={feature.title}
                className="group relative bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-xl md:rounded-2xl p-3.5 md:p-6 hover:border-brand-200 hover:shadow-card transition-all"
              >
                <div className="h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-3 md:mb-4 transition-colors">
                  <Icon
                    className="h-5 w-5 md:h-6 md:w-6 text-brand-700"
                    strokeWidth={2}
                  />
                </div>
                <h3 className="font-display font-bold text-sm md:text-lg text-slate-900 leading-tight">
                  {feature.title}
                </h3>
                <p className="mt-1 md:mt-1.5 text-[11px] md:text-sm text-slate-600 leading-snug line-clamp-2 md:line-clamp-none">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
