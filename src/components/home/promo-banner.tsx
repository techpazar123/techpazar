import Link from "next/link";
import { ArrowRight, Zap, Gift, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Promo Banner — Mobile-first
 *
 * Mobilde: Tek sütun, dikey, geniş CTA
 * Desktop: 2 sütun (sol metin / sağ dekoratif)
 */
export function PromoBanner() {
  return (
    <section className="py-8 md:py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl hero-gradient">
          {/* Pattern */}
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-400/30 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-6 lg:gap-8 items-center p-6 md:p-10 lg:p-14 text-white">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-[11px] md:text-xs font-medium mb-3 md:mb-4">
                <Zap
                  className="h-3.5 w-3.5 text-amber-300"
                  fill="currentColor"
                />
                SINIRLI SÜREYE ÖZEL
              </div>

              <h2 className="font-display font-bold text-2xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
                Tüm ürünlerde{" "}
                <span className="bg-gradient-to-r from-amber-300 to-amber-100 bg-clip-text text-transparent">
                  %30&apos;a varan
                </span>{" "}
                indirim
              </h2>

              <p className="mt-3 md:mt-4 text-sm md:text-lg text-slate-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Bu hafta sonuna özel kampanya! Premium ürünler stoklarla
                sınırlı, kaçırmayın.
              </p>

              <div className="mt-5 md:mt-6 flex flex-col sm:flex-row gap-2.5 sm:gap-3 justify-center lg:justify-start">
                <Link href="/urunler" className="w-full sm:w-auto">
                  <Button size="xl" variant="primary" className="w-full sm:w-auto">
                    Fırsatları Gör
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Dekoratif sağ blok — sadece desktop */}
            <div className="hidden lg:flex justify-end gap-4">
              <div className="space-y-4">
                <BannerStat
                  icon={Gift}
                  label="Hediye paketi"
                  value="Ücretsiz"
                />
                <BannerStat
                  icon={Clock}
                  label="Bitmesine"
                  value="3 gün kaldı"
                />
              </div>
            </div>

            {/* Mobil/tablet alt rozetler */}
            <div className="lg:hidden flex justify-center gap-2 md:gap-3">
              <MiniBadge icon={Gift} label="Hediye paketi ücretsiz" />
              <MiniBadge icon={Clock} label="3 gün kaldı" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BannerStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gift;
  label: string;
  value: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-4 md:p-5 min-w-[180px]">
      <Icon className="h-6 w-6 text-amber-300" />
      <p className="text-xs text-slate-300 mt-3">{label}</p>
      <p className="font-display font-bold text-lg mt-0.5">{value}</p>
    </div>
  );
}

function MiniBadge({
  icon: Icon,
  label,
}: {
  icon: typeof Gift;
  label: string;
}) {
  return (
    <div className="glass-card rounded-full px-3 py-1.5 flex items-center gap-1.5 text-[11px] md:text-xs font-medium">
      <Icon className="h-3.5 w-3.5 text-amber-300" />
      <span>{label}</span>
    </div>
  );
}
