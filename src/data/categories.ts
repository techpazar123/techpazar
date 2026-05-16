import { Category } from "@/types";

export const categories: Category[] = [
  {
    slug: "telefon-aksesuarlari",
    name: "Telefon Aksesuarları",
    description: "Kılıf, ekran koruyucu, tutucu ve daha fazlası",
    icon: "Smartphone",
  },
  {
    slug: "bilgisayar-aksesuarlari",
    name: "Bilgisayar Aksesuarları",
    description: "Mouse, klavye, stand, hub ve çevre birimleri",
    icon: "Monitor",
  },
  {
    slug: "kulaklik",
    name: "Kulaklık",
    description: "Bluetooth, kablolu ve gaming kulaklıklar",
    icon: "Headphones",
  },
  {
    slug: "akilli-saat",
    name: "Akıllı Saat",
    description: "Spor ve sağlık takibi için akıllı saatler",
    icon: "Watch",
  },
  {
    slug: "gaming",
    name: "Gaming Ürünleri",
    description: "Oyuncu ekipmanları, mousepad, kontrolcü",
    icon: "Gamepad2",
  },
  {
    slug: "sarj-aletleri",
    name: "Şarj Aletleri",
    description: "Hızlı şarj cihazları ve powerbank",
    icon: "BatteryCharging",
  },
  {
    slug: "kablolar",
    name: "Kablolar",
    description: "Type-C, Lightning, HDMI ve diğer kablolar",
    icon: "Cable",
  },
  {
    slug: "tablet-aksesuarlari",
    name: "Tablet Aksesuarları",
    description: "Tablet kılıfları, kalemler ve standlar",
    icon: "Tablet",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
