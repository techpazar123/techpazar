import { Product } from "@/types";

/**
 * Mock ürün verileri.
 * İleride veritabanına bağlandığında bu dosya kaldırılır ve
 * lib/products.ts içindeki fonksiyonlar DB'den okuyacak şekilde değiştirilir.
 */
export const products: Product[] = [
  {
    id: "p1",
    slug: "kablosuz-bluetooth-kulaklik-pro",
    name: "Kablosuz Bluetooth Kulaklık Pro",
    description:
      "Aktif gürültü engelleme (ANC), 40 saat pil ömrü ve hi-fi ses kalitesi sunan premium kablosuz kulaklık. Bluetooth 5.3 ile kararlı bağlantı, çift cihaz eşleştirme ve dokunmatik kontrol.",
    category: "kulaklik",
    price: 2499,
    discountPrice: 1899,
    stock: 24,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?w=800&q=80",
    ],
    specs: [
      { label: "Bağlantı", value: "Bluetooth 5.3" },
      { label: "Pil Ömrü", value: "40 saat" },
      { label: "Şarj", value: "Type-C, Hızlı şarj" },
      { label: "ANC", value: "Aktif gürültü engelleme" },
      { label: "Garanti", value: "24 ay" },
    ],
    featured: true,
    createdAt: "2026-04-20T10:00:00Z",
  },
  {
    id: "p2",
    slug: "rgb-gaming-mouse-7200dpi",
    name: "RGB Gaming Mouse 7200 DPI",
    description:
      "Profesyonel oyuncular için tasarlanmış, 7 programlanabilir tuş ve RGB ışıklandırmaya sahip ergonomik gaming mouse. PixArt PMW3389 sensör.",
    category: "gaming",
    price: 899,
    discountPrice: 749,
    stock: 42,
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&q=80",
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&q=80",
    ],
    specs: [
      { label: "DPI", value: "7200 (ayarlanabilir)" },
      { label: "Tuş Sayısı", value: "7 programlanabilir" },
      { label: "Sensör", value: "PixArt PMW3389" },
      { label: "Ağırlık", value: "95 g" },
      { label: "Aydınlatma", value: "RGB Chroma" },
    ],
    featured: true,
    createdAt: "2026-05-01T10:00:00Z",
  },
  {
    id: "p3",
    slug: "mekanik-klavye-blue-switch",
    name: "Mekanik Klavye Blue Switch TKL",
    description:
      "Tenkeyless (TKL) tasarımlı, blue switch'li mekanik klavye. RGB arka aydınlatma, anti-ghosting özelliği ve dayanıklı alüminyum gövde.",
    category: "gaming",
    price: 1799,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    ],
    specs: [
      { label: "Switch", value: "Outemu Blue" },
      { label: "Layout", value: "TKL (87 tuş)" },
      { label: "Aydınlatma", value: "RGB her tuş" },
      { label: "Bağlantı", value: "USB-C (ayrılabilir)" },
      { label: "Gövde", value: "Alüminyum" },
    ],
    featured: true,
    createdAt: "2026-04-15T10:00:00Z",
  },
  {
    id: "p4",
    slug: "type-c-hizli-sarj-kablosu-100w",
    name: "Type-C Hızlı Şarj Kablosu 100W",
    description:
      "100W PD hızlı şarj destekli, örgü kaplı dayanıklı Type-C to Type-C kablo. 2 metre uzunluk, MacBook ve tüm Type-C cihazlarla uyumlu.",
    category: "kablolar",
    price: 249,
    discountPrice: 179,
    stock: 120,
    images: [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80",
      "https://images.unsplash.com/photo-1601524909162-ae8725290836?w=800&q=80",
    ],
    specs: [
      { label: "Güç", value: "100W PD" },
      { label: "Uzunluk", value: "2 metre" },
      { label: "Kaplama", value: "Naylon örgü" },
      { label: "Veri Hızı", value: "USB 2.0 / 480 Mbps" },
      { label: "Garanti", value: "12 ay" },
    ],
    featured: false,
    createdAt: "2026-05-10T10:00:00Z",
  },
  {
    id: "p5",
    slug: "akilli-saat-amoled-spor",
    name: "Akıllı Saat AMOLED Spor Edition",
    description:
      "1.43\" AMOLED ekran, nabız ve SpO2 sensörü, 100+ spor modu, IP68 su geçirmezlik. Bluetooth arama, müzik kontrolü ve mesaj bildirimleri.",
    category: "akilli-saat",
    price: 2199,
    discountPrice: 1699,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80",
    ],
    specs: [
      { label: "Ekran", value: "1.43\" AMOLED" },
      { label: "Pil", value: "14 gün tipik" },
      { label: "Sensör", value: "Nabız, SpO2, ivmeölçer" },
      { label: "Su Geçirmezlik", value: "IP68" },
      { label: "Spor Modu", value: "100+" },
    ],
    featured: true,
    createdAt: "2026-04-25T10:00:00Z",
  },
  {
    id: "p6",
    slug: "ergonomik-laptop-standi-aluminyum",
    name: "Ergonomik Laptop Standı Alüminyum",
    description:
      "10-17\" laptoplara uyumlu, alüminyum gövdeli, 6 kademeli yükseklik ayarlı ergonomik laptop standı. Katlanabilir ve hafif tasarım.",
    category: "bilgisayar-aksesuarlari",
    price: 749,
    discountPrice: 599,
    stock: 28,
    images: [
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&q=80",
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
    ],
    specs: [
      { label: "Malzeme", value: "Anodize alüminyum" },
      { label: "Uyumluluk", value: "10\" - 17\" laptoplar" },
      { label: "Kademe", value: "6 yükseklik ayarı" },
      { label: "Maks. Yük", value: "10 kg" },
      { label: "Özellik", value: "Katlanabilir" },
    ],
    featured: false,
    createdAt: "2026-04-30T10:00:00Z",
  },
  {
    id: "p7",
    slug: "powerbank-20000-mah-pd-22-5w",
    name: "Powerbank 20.000 mAh PD 22.5W",
    description:
      "20.000 mAh kapasite, 22.5W PD hızlı şarj, dijital ekran ve 3 çıkış noktası. Telefonu 4-5 kez tam şarj edebilen yüksek kapasiteli taşınabilir şarj cihazı.",
    category: "sarj-aletleri",
    price: 1199,
    discountPrice: 899,
    stock: 50,
    images: [
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80",
      "https://images.unsplash.com/photo-1606293459209-2ce2089a09b0?w=800&q=80",
    ],
    specs: [
      { label: "Kapasite", value: "20.000 mAh" },
      { label: "Çıkış", value: "22.5W PD" },
      { label: "Port", value: "2x USB-A + 1x Type-C" },
      { label: "Ekran", value: "Dijital LED" },
      { label: "Şarj Süresi", value: "5 saat (hızlı şarj)" },
    ],
    featured: true,
    createdAt: "2026-05-05T10:00:00Z",
  },
  {
    id: "p8",
    slug: "aliminyum-telefon-tutucu-arac",
    name: "Alüminyum Telefon Tutucu - Araç",
    description:
      "Manyetik, 360° dönebilen, alüminyum gövdeli araç içi telefon tutucu. Havalandırma ızgarasına kolayca takılır, MagSafe uyumlu.",
    category: "telefon-aksesuarlari",
    price: 399,
    discountPrice: 299,
    stock: 0, // stokta yok
    images: [
      "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=800&q=80",
      "https://images.unsplash.com/photo-1567721913486-6585f069b332?w=800&q=80",
    ],
    specs: [
      { label: "Malzeme", value: "Alüminyum + silikon" },
      { label: "Bağlantı", value: "Manyetik / MagSafe" },
      { label: "Dönüş", value: "360°" },
      { label: "Montaj", value: "Havalandırma ızgarası" },
      { label: "Uyumluluk", value: "Tüm telefonlar" },
    ],
    featured: false,
    createdAt: "2026-03-20T10:00:00Z",
  },
];
