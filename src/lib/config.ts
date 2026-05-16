/**
 * TechPazar Site Konfigürasyonu
 * Site adı, iletişim bilgileri ve genel ayarlar buradan yönetilir.
 * İleride .env dosyasından da okunabilecek şekilde tasarlandı.
 */

export const siteConfig = {
  name: "TechPazar",
  description:
    "En yeni teknolojik ürünleri güvenle satın al. Telefon aksesuarları, kulaklık, akıllı saat, gaming ürünleri ve daha fazlası.",
  url: "https://techpazar.com",
  ogImage: "/og.png",

  // İletişim bilgileri
  contact: {
    phone: "+90 555 555 5555",
    whatsapp: "905555555555", // ülke kodu + numara (başında + olmadan)
    email: "destek@techpazar.com",
    address: "İzmir, Türkiye",
  },

  // Sosyal medya
  social: {
    instagram: "https://instagram.com/techpazar",
    twitter: "https://twitter.com/techpazar",
    facebook: "https://facebook.com/techpazar",
  },

  // Ödeme
  payment: {
    shopierLink: "https://shopier.com/techpazar",
    bankName: "Ziraat Bankası",
    iban: "TR00 0000 0000 0000 0000 0000 00",
    accountHolder: "TechPazar Ticaret",
  },

  // Avantajlar (Ana sayfada gösterilir)
  features: [
    {
      title: "Hızlı Teslimat",
      description: "Aynı gün kargo, 1-3 iş günü içinde kapınızda",
      icon: "Truck",
    },
    {
      title: "Güvenli Alışveriş",
      description: "SSL sertifikalı ödeme, %100 müşteri memnuniyeti",
      icon: "ShieldCheck",
    },
    {
      title: "7/24 Destek",
      description: "WhatsApp üzerinden anında müşteri desteği",
      icon: "Headphones",
    },
    {
      title: "Uygun Fiyat",
      description: "En iyi fiyat garantisi, sürpriz indirimler",
      icon: "BadgePercent",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
