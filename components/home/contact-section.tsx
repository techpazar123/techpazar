"use client";

/**
 * İletişim Bölümü — Ana Sayfa
 *
 * Telefon, e-posta ve WhatsApp ile hızlı iletişim.
 * Her satır mobilde dokunmaya uygun ve tek tıkla aksiyon yapılır:
 *  - Telefon → tel: bağlantısı (telefon uygulamasını açar)
 *  - E-posta → mailto: bağlantısı
 *  - WhatsApp → wa.me linki, mesaj önceden doldurulmuş
 */

import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="iletisim" className="section-padding bg-white">
      <div className="container">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs md:text-sm font-medium text-brand-700 mb-1 md:mb-2">
            Size yardımcı olalım
          </p>
          <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight">
            Bize ulaşın
          </h2>
          <p className="text-slate-600 mt-2 md:mt-3 text-sm md:text-base max-w-xl mx-auto">
            Sorularınız için 7/24 yanınızdayız. En hızlı yanıt için
            WhatsApp&apos;tan ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 max-w-5xl mx-auto">
          {/* WhatsApp - öne çıkan */}
          <a
            href={whatsappLink(
              siteConfig.contact.whatsapp,
              `Merhaba, ${siteConfig.name} hakkında bilgi almak istiyorum.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-5 md:p-6 text-white shadow-soft active:scale-[0.98] transition-transform sm:col-span-2 lg:col-span-1"
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <div className="h-11 w-11 md:h-12 md:w-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center mb-3 md:mb-4">
                <MessageCircle className="h-5 w-5 md:h-6 md:w-6 text-white" fill="currentColor" />
              </div>
              <h3 className="font-display font-bold text-lg md:text-xl">
                WhatsApp Destek
              </h3>
              <p className="text-sm text-emerald-50 mt-1 mb-4">
                En hızlı yanıt için bize WhatsApp&apos;tan yazın
              </p>
              <Button
                size="lg"
                className="w-full bg-white text-emerald-700 hover:bg-emerald-50 group-active:scale-95 transition-transform"
                tabIndex={-1}
              >
                <MessageCircle className="h-4 w-4 mr-2" fill="currentColor" />
                Mesaj Yaz
              </Button>
            </div>
          </a>

          {/* Telefon */}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
            className="group bg-white border border-slate-200 rounded-2xl p-5 md:p-6 active:border-brand-300 hover:border-brand-300 hover:shadow-card transition-all"
          >
            <div className="h-11 w-11 md:h-12 md:w-12 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-3 md:mb-4 transition-colors">
              <Phone className="h-5 w-5 md:h-6 md:w-6 text-brand-700" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900">
              Telefon
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Hafta içi 09:00 – 18:00
            </p>
            <p className="mt-3 md:mt-4 font-display font-bold text-base md:text-lg text-brand-700 group-hover:text-brand-900 transition-colors">
              {siteConfig.contact.phone}
            </p>
          </a>

          {/* E-posta */}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="group bg-white border border-slate-200 rounded-2xl p-5 md:p-6 active:border-brand-300 hover:border-brand-300 hover:shadow-card transition-all"
          >
            <div className="h-11 w-11 md:h-12 md:w-12 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center mb-3 md:mb-4 transition-colors">
              <Mail className="h-5 w-5 md:h-6 md:w-6 text-brand-700" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900">
              E-posta
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              24 saat içinde yanıt
            </p>
            <p className="mt-3 md:mt-4 font-display font-bold text-base md:text-lg text-brand-700 group-hover:text-brand-900 transition-colors break-all">
              {siteConfig.contact.email}
            </p>
          </a>
        </div>

        {/* Alt bilgi şeridi */}
        <div className="mt-6 md:mt-8 max-w-5xl mx-auto grid sm:grid-cols-2 gap-3 md:gap-4">
          <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3.5 md:p-4">
            <div className="h-9 w-9 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
              <MapPin className="h-4 w-4 text-brand-700" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Adres</p>
              <p className="text-sm font-medium text-slate-900 truncate">
                {siteConfig.contact.address}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3.5 md:p-4">
            <div className="h-9 w-9 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
              <Clock className="h-4 w-4 text-brand-700" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Çalışma Saatleri</p>
              <p className="text-sm font-medium text-slate-900">
                Pzt-Cum 09:00 – 18:00
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
