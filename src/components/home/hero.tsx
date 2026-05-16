import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Hero — Mobile-first
 *
 * Mobilde:
 *  - Kompakt, başlık + alt başlık + tek büyük CTA
 *  - İkincil CTA altta
 *  - Güven göstergeleri yatay scroll
 *
 * Desktop'ta:
 *  - 2 sütun: sol metin, sağ dekoratif kart
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden hero-gradient text-white">
      {/* Pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Decorative orbs - mobilde küçültülmüş */}
      <div className="absolute -top-24 -right-24 w-64 md:w-96 h-64 md:h-96 bg-brand-500/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-64 md:w-96 h-64 md:h-96 bg-brand-400/20 rounded-full blur-3xl" />

      <div className="relative container py-10 md:py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Sol içerik */}
          <div className="space-y-4 md:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-[11px] md:text-xs font-medium">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Aynı gün kargo · Türkiye geneli
            </div>

            <h1 className="font-display font-bold text-3xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
              En yeni{" "}
              <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent">
                teknolojik ürünleri
              </span>{" "}
              güvenle satın al
            </h1>

            <p className="text-sm md:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Kulaklık, akıllı saat, gaming ekipmanı, şarj aletleri ve daha
              fazlası... Premium kalite, uygun fiyat, hızlı teslimat.
            </p>

            {/* CTA'lar — mobilde dikey, geniş */}
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2">
              <Link href="/urunler" className="w-full sm:w-auto">
                <Button
                  size="xl"
                  variant="primary"
                  className="w-full sm:w-auto group shadow-glow"
                >
                  Alışverişe Başla
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/urunler?kategori=gaming" className="w-full sm:w-auto">
                <Button
                  size="xl"
                  variant="outline"
                  className="w-full sm:w-auto bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
                >
                  Gaming Koleksiyonu
                </Button>
              </Link>
            </div>

            {/* Güven göstergeleri — yatay scroll mobilde */}
            <div className="flex gap-4 md:gap-6 pt-3 md:pt-4 text-xs md:text-sm overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 justify-start lg:justify-start">
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Truck className="h-4 w-4 text-brand-300" />
                <span className="text-slate-300 whitespace-nowrap">
                  1.500₺ üzeri ücretsiz
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <ShieldCheck className="h-4 w-4 text-brand-300" />
                <span className="text-slate-300 whitespace-nowrap">
                  Güvenli ödeme
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <Star className="h-4 w-4 text-amber-300" fill="currentColor" />
                <span className="text-slate-300 whitespace-nowrap">
                  4.9/5 puan
                </span>
              </div>
            </div>
          </div>

          {/* Sağ görsel kart kümesi - sadece desktop */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square">
              <div className="absolute top-8 left-8 w-72 h-72 rounded-3xl glass-card rotate-6" />
              <div className="absolute top-0 right-0 w-72 h-72 rounded-3xl glass-card -rotate-3" />

              <div className="absolute inset-0 m-auto w-80 h-80 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
                <div className="absolute inset-0 grid-pattern opacity-30 rounded-3xl" />
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-2 py-1 bg-amber-400 text-brand-950 text-xs font-bold rounded-md mb-3">
                      ÖZEL FIRSAT
                    </div>
                    <h3 className="font-display text-2xl font-bold leading-tight">
                      Bluetooth Kulaklık Pro
                    </h3>
                    <p className="text-sm text-slate-300 mt-2">
                      40 saat pil ömrü · ANC
                    </p>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-display font-bold">
                        1.899 ₺
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        2.499 ₺
                      </span>
                    </div>
                    <p className="text-xs text-emerald-300 font-semibold mt-1">
                      %24 indirim · Stoklarla sınırlı
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
