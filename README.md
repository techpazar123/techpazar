# TechPazar — Modern E-Ticaret Sitesi

Next.js 14 (App Router), TypeScript ve Tailwind CSS ile geliştirilmiş, **Shopier tarzında** modern ve mobil uyumlu bir teknolojik ürün e-ticaret sitesi.

> Site adı, renkler, iletişim ve ödeme bilgileri tek bir dosyadan (`src/lib/config.ts`) değiştirilebilir.

---

## 🚀 Hızlı Başlangıç

### Gereksinimler
- Node.js **18.17+** (öneri: 20 LTS)
- npm veya pnpm/yarn

### Kurulum

```bash
# 1) Bağımlılıkları yükleyin
npm install

# 2) Geliştirme sunucusunu başlatın
npm run dev

# 3) Tarayıcıdan açın
# http://localhost:3000
```

### Üretim build'i

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## 🔐 Admin Paneli

Admin paneline `/admin/login` adresinden erişebilirsiniz.

**Demo giriş bilgileri:**
```
Kullanıcı adı: admin
Şifre:         admin123
```

> ⚠️ Bu bilgiler `src/lib/auth.ts` içinde sabit olarak tanımlıdır ve **yalnızca başlangıç sürümü içindir**. Üretim için aşağıdaki "Üretime Geçiş" bölümüne bakın.

### Admin panel özellikleri
- ✅ Ürün ekleme, düzenleme, silme
- ✅ Birden fazla ürün görseli ekleme (URL ile)
- ✅ İndirimli fiyat, stok, kategori, teknik özellikler
- ✅ "Öne çıkan ürün" işaretleme
- ✅ Sipariş listesi ve detayı
- ✅ Sipariş durumu değiştirme (Yeni → Hazırlanıyor → Kargoda → Tamamlandı / İptal)
- ✅ Sipariş istatistikleri (toplam ciro, yeni sipariş sayısı)
- ✅ Ürünleri örnek verilere geri yükleme

---

## 📁 Proje Yapısı

```
techpazar/
├── src/
│   ├── app/                          # Next.js App Router sayfaları
│   │   ├── page.tsx                  # Ana sayfa
│   │   ├── layout.tsx                # Kök layout
│   │   ├── providers.tsx             # Context provider'ları (Cart, Favorites, Toaster)
│   │   ├── globals.css               # Tailwind + özel stiller
│   │   ├── not-found.tsx             # 404 sayfası
│   │   ├── urunler/                  # Ürün listeleme + filtreler
│   │   ├── urun/[id]/                # Ürün detay sayfası
│   │   ├── sepet/                    # Sepet
│   │   ├── odeme/                    # Ödeme / Checkout
│   │   ├── favoriler/                # Favoriler
│   │   └── admin/                    # Admin panel
│   │       ├── layout.tsx            # Admin layout (sidebar + auth guard)
│   │       ├── login/                # Giriş sayfası
│   │       ├── products/             # Ürün yönetimi
│   │       │   ├── new/              # Yeni ürün
│   │       │   └── [id]/edit/        # Düzenle
│   │       └── orders/               # Sipariş yönetimi
│   │
│   ├── components/
│   │   ├── ui/                       # Temel UI primitive'leri (Button, Input, Card, Badge, ...)
│   │   ├── layout/                   # Header, Footer, WhatsAppButton, SiteShell
│   │   ├── home/                     # Ana sayfa bileşenleri
│   │   ├── product/                  # ProductCard
│   │   └── admin/                    # Admin'e özel bileşenler (ProductForm)
│   │
│   ├── context/                      # React Context'leri
│   │   ├── cart-context.tsx          # Sepet
│   │   └── favorites-context.tsx     # Favoriler
│   │
│   ├── data/                         # Mock veri (seed)
│   │   ├── categories.ts             # 8 kategori
│   │   ├── products.ts               # 8 örnek ürün
│   │   └── reviews.ts                # Müşteri yorumları
│   │
│   ├── lib/                          # İş mantığı katmanı
│   │   ├── config.ts                 # ⭐ Site konfigürasyonu (isim, iletişim, ödeme)
│   │   ├── auth.ts                   # Admin auth (geçici)
│   │   ├── products-store.ts         # Ürün CRUD (localStorage)
│   │   ├── orders-store.ts           # Sipariş CRUD (localStorage)
│   │   └── utils.ts                  # Yardımcılar (formatPrice, formatDate, slugify, ...)
│   │
│   └── types/
│       └── index.ts                  # Tüm TypeScript tipleri
│
├── public/                           # Statik dosyalar
├── tailwind.config.ts                # Renkler, fontlar, animasyonlar
├── tsconfig.json
├── next.config.js
└── package.json
```

---

## ⚙️ Özelleştirme

### Site adını ve bilgileri değiştirme

Tüm marka bilgileri tek dosyada: **`src/lib/config.ts`**

```typescript
export const siteConfig = {
  name: "TechPazar",             // ← Site adı
  description: "...",            // ← SEO açıklaması
  
  contact: {
    phone: "+90 555 555 5555",
    whatsapp: "905555555555",    // ← WhatsApp butonu için
    email: "destek@techpazar.com",
    address: "İzmir, Türkiye",
  },
  
  payment: {
    shopierLink: "https://shopier.com/techpazar",  // ← Shopier ödeme linkiniz
    bankName: "Ziraat Bankası",                    // ← Havale için banka
    iban: "TR00 0000 0000 0000 0000 0000 00",
    accountHolder: "TechPazar Ticaret",
  },
  
  features: [ /* avantaj kartları */ ],
}
```

### Renkleri değiştirme

Marka renkleri: **`tailwind.config.ts`** içindeki `brand` paleti.
Lacivert/koyu mavi yerine farklı bir tema istiyorsanız `brand-50 → brand-950` değerlerini değiştirin.

### Kategoriler

`src/data/categories.ts` dosyasında düzenleyin. Yeni kategori eklerken `src/types/index.ts` içindeki `CategorySlug` union'ına da eklemeyi unutmayın.

---

## 💾 Veri Yönetimi

Şu anki sürümde **veriler localStorage'da** tutulur:
- `techpazar_products` → Ürünler
- `techpazar_orders` → Siparişler
- `techpazar_cart` → Sepet
- `techpazar_favorites` → Favoriler
- `techpazar_admin_session` → Admin oturumu

İlk açılışta `src/data/products.ts` içindeki örnek ürünler otomatik yüklenir.

> Her tarayıcı kendi verisini tutar. Verileri sıfırlamak için tarayıcının localStorage'ını temizleyin veya admin panelinden **"Örnekleri Geri Yükle"** butonunu kullanın.

---

## 🔄 Veritabanına Geçiş

Kod yapısı, gerçek bir veritabanına geçişi kolaylaştıracak şekilde tasarlandı.

Yapmanız gerekenler:

1. **`src/lib/products-store.ts`** ve **`src/lib/orders-store.ts`** içindeki fonksiyonların gövdelerini API çağrılarıyla (`fetch`, Prisma, Drizzle, Supabase vb.) değiştirin. Fonksiyon imzaları aynı kalabilir.
2. Yeni API route'larını `src/app/api/...` altında oluşturun.
3. Sepet ve favoriler için kullanıcı hesapları eklenecekse Context'leri sunucu tarafına bağlayın.

Örnek (Prisma ile):
```typescript
// src/lib/products-store.ts (sonraki sürüm)
export async function getAllProducts(): Promise<Product[]> {
  return prisma.product.findMany({ orderBy: { createdAt: "desc" } });
}
```

---

## 🔒 Üretime Geçiş — Güvenlik

Mevcut admin auth **demo amaçlıdır** ve şu sınırlamaları vardır:
- Şifre kodda sabit (`admin/admin123`)
- Doğrulama tamamen client-side (localStorage bayrağı)
- Hiçbir gerçek koruma yoktur

**Yapılması gerekenler:**
1. **NextAuth.js** / **Clerk** / **Auth.js** gibi bir kütüphane entegre edin
2. Admin sayfalarını `middleware.ts` ile sunucu tarafında koruyun
3. Şifreleri **bcrypt** ile hashleyin, DB'de saklayın
4. HttpOnly cookie + CSRF koruması ekleyin

```typescript
// middleware.ts (örnek)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/admin") &&
      req.nextUrl.pathname !== "/admin/login") {
    const session = req.cookies.get("session-token");
    if (!session) {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }
}
```

---

## 🌐 SEO

- `src/app/layout.tsx` içinde `Metadata` ile temel SEO yapıldı
- Ürün detay sayfaları kendi başlık ve açıklamalarını üretir
- `next/image` ile lazy loading
- Semantik HTML + erişilebilir (a11y) kart yapıları
- Open Graph görseli için `public/og.png` ekleyin

---

## 🛠 Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Framework | Next.js 14 (App Router) |
| Dil | TypeScript |
| Stil | Tailwind CSS + tailwindcss-animate |
| UI | Shadcn UI tarzı özel primitive'ler |
| Icon | lucide-react |
| Bildirimler | sonner |
| Util | clsx, tailwind-merge, class-variance-authority |

---

## 📋 Yapılacaklar (Yol Haritası)

- [ ] Görselleri Cloudinary/S3'e yükleme (sadece URL yerine)
- [ ] Gerçek veritabanı (Prisma + PostgreSQL)
- [ ] NextAuth.js entegrasyonu
- [ ] Müşteri hesapları ve sipariş geçmişi
- [ ] Stok yönetimi (otomatik düşüm)
- [ ] Kupon / indirim kodu sistemi
- [ ] Çoklu dil desteği (next-intl)
- [ ] Webhook ile gerçek Shopier ödeme onayı
- [ ] E-posta bildirimleri (Resend / SendGrid)

---

## 📄 Lisans

Bu proje sizin işletmeniz için hazırlanmış olup özelleştirilerek kullanılabilir.

**İyi satışlar! 🛒**
