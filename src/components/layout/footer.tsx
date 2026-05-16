import Link from "next/link";
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
  CreditCard,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { categories } from "@/data/categories";

/**
 * Footer — Mobile-first
 *
 * Mobilde:
 *  - 2 sütun grid (kategoriler/kurumsal)
 *  - İletişim alt blokta
 *  - Bottom-nav'ın üzerinde kalmaması için padding ayarlı (SiteShell halleder)
 *
 * Desktop:
 *  - 4 sütun klasik layout
 */
export function Footer() {
  return (
    <footer className="bg-brand-950 text-slate-300">
      {/* Üst öne çıkanlar — mobilde 2 sütun, kompakt */}
      <div className="border-b border-white/10">
        <div className="container py-5 md:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {[
              { icon: Truck, label: "Hızlı Teslimat" },
              { icon: ShieldCheck, label: "Güvenli Alışveriş" },
              { icon: Headphones, label: "7/24 Destek" },
              { icon: CreditCard, label: "Güvenli Ödeme" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <div className="h-9 w-9 md:h-10 md:w-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-4 w-4 md:h-5 md:w-5 text-brand-400" />
                </div>
                <span className="text-xs md:text-sm font-medium text-white leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Marka — mobilde full width */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-brand-600 flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-xs md:text-sm leading-relaxed text-slate-400 max-w-xs">
              Teknolojik ürünleri en uygun fiyata, güvenle satın alın. Aynı gün
              kargo, %100 müşteri memnuniyeti.
            </p>
            <div className="flex gap-2">
              <SocialLink
                href={siteConfig.social.instagram}
                icon={Instagram}
                label="Instagram"
              />
              <SocialLink
                href={siteConfig.social.twitter}
                icon={Twitter}
                label="Twitter"
              />
              <SocialLink
                href={siteConfig.social.facebook}
                icon={Facebook}
                label="Facebook"
              />
            </div>
          </div>

          {/* Kategoriler */}
          <div>
            <h4 className="font-display font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">
              Kategoriler
            </h4>
            <ul className="space-y-1.5 md:space-y-2">
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/urunler?kategori=${c.slug}`}
                    className="text-xs md:text-sm text-slate-400 active:text-white hover:text-white transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h4 className="font-display font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">
              Kurumsal
            </h4>
            <ul className="space-y-1.5 md:space-y-2">
              <li>
                <Link
                  href="/urunler"
                  className="text-xs md:text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Tüm Ürünler
                </Link>
              </li>
              <li>
                <span className="text-xs md:text-sm text-slate-400">
                  Hakkımızda
                </span>
              </li>
              <li>
                <span className="text-xs md:text-sm text-slate-400">
                  İade & Değişim
                </span>
              </li>
              <li>
                <span className="text-xs md:text-sm text-slate-400">
                  Kargo & Teslimat
                </span>
              </li>
              <li>
                <span className="text-xs md:text-sm text-slate-400">
                  KVKK
                </span>
              </li>
            </ul>
          </div>

          {/* İletişim — mobilde col-span-2 */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">
              İletişim
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2 text-xs md:text-sm text-slate-400">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand-400" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Alt */}
      <div className="border-t border-white/10">
        <div className="container py-4 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 md:gap-3">
          <p className="text-[11px] md:text-xs text-slate-400 text-center">
            © {new Date().getFullYear()} {siteConfig.name}. Tüm hakları
            saklıdır.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-500 flex-wrap justify-center">
            <span>Güvenli ödeme:</span>
            <span className="font-semibold text-slate-300">Visa</span>
            <span>·</span>
            <span className="font-semibold text-slate-300">Mastercard</span>
            <span>·</span>
            <span className="font-semibold text-slate-300">Troy</span>
            <span>·</span>
            <span className="font-semibold text-slate-300">Shopier</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Instagram;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="h-10 w-10 rounded-lg bg-white/5 active:bg-white/15 hover:bg-white/10 flex items-center justify-center transition-colors"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
