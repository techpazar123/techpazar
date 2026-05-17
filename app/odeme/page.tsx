"use client";

/**
 * Ödeme — Mobile-first
 *
 * Mobilde:
 *  - Adım göstergesi (Sepet → Bilgiler → Onay) üstte
 *  - Tek sütun form
 *  - Açılır/kapanır "Sipariş Özeti" üstte
 *  - Sticky alt CTA: toplam + "Siparişi Tamamla" butonu
 *  - Bottom nav GİZLENİR (checkout odak akışı)
 *
 * Desktop'ta:
 *  - 2 sütun: form + sticky özet panel
 */

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Landmark,
  Banknote,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Copy,
  Home,
  Package,
} from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { useCart } from "@/context/cart-context";
import { siteConfig } from "@/lib/config";
import { cn, formatPrice, generateOrderNumber } from "@/lib/utils";
import { getProductImage } from "@/lib/image-utils";
import { createOrder } from "@/lib/orders-store";
import { PaymentMethod, Order } from "@/types";
import { toast } from "sonner";

const FREE_SHIPPING_THRESHOLD = 1500;

export default function CheckoutPage() {
  const router = useRouter();
  const { itemsWithProduct, totalPrice, clearCart } = useCart();

  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    note: "",
    paymentMethod: "transfer" as PaymentMethod,
  });

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : 49.9;
  const grandTotal = totalPrice + shipping;

  // Sepet boşsa /sepet'e yönlendir
  useEffect(() => {
    if (itemsWithProduct.length === 0 && !completedOrder) {
      router.replace("/sepet");
    }
  }, [itemsWithProduct.length, completedOrder, router]);

  function update<K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validateForm(): string | null {
    if (!form.fullName.trim()) return "İsim soyisim zorunludur";
    if (!form.phone.trim()) return "Telefon numarası zorunludur";
    if (!/^[0-9 +()-]{10,}$/.test(form.phone))
      return "Geçerli bir telefon numarası girin";
    if (!form.email.trim()) return "E-posta zorunludur";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return "Geçerli bir e-posta adresi girin";
    if (!form.address.trim() || form.address.length < 10)
      return "Lütfen tam adresinizi girin (en az 10 karakter)";
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateForm();
    if (err) {
      toast.error(err);
      // Hata olunca formu en üste scroll'la
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);

    const orderNumber = generateOrderNumber();
    const newOrder: Order = {
      id: `o-${Date.now()}`,
      orderNumber,
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
      },
      items: itemsWithProduct.map((i) => ({
        productId: i.productId,
        productName: i.product.name,
        price: i.product.discountPrice ?? i.product.price,
        quantity: i.quantity,
      })),
      note: form.note.trim() || undefined,
      paymentMethod: form.paymentMethod,
      total: grandTotal,
      status: "new",
      createdAt: new Date().toISOString(),
    };

    createOrder(newOrder);
    setCompletedOrder(newOrder);
    clearCart();
    setSubmitting(false);
    toast.success("Siparişiniz alındı!");
    // Üste scroll
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function copyIban() {
    navigator.clipboard.writeText(siteConfig.payment.iban.replace(/\s/g, ""));
    toast.success("IBAN kopyalandı");
  }

  // ============ BAŞARI EKRANI ============
  if (completedOrder) {
    return (
      <SiteShell hideBottomNav>
        <div className="container py-8 md:py-16">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-6 md:mb-8">
              <div className="h-16 w-16 md:h-20 md:w-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <Check
                  className="h-8 w-8 md:h-10 md:w-10 text-emerald-600"
                  strokeWidth={3}
                />
              </div>
              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900">
                Siparişiniz alındı! 🎉
              </h1>
              <p className="text-slate-600 mt-3 text-sm md:text-base">
                Sipariş onayı e-posta adresinize gönderilecektir.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-card">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-sm text-slate-600">Sipariş No</span>
                <span className="font-display font-bold text-brand-700 text-lg">
                  {completedOrder.orderNumber}
                </span>
              </div>
              <div className="pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Toplam</span>
                  <span className="font-semibold text-base">
                    {formatPrice(completedOrder.total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Ödeme yöntemi</span>
                  <span className="font-semibold text-right">
                    {completedOrder.paymentMethod === "transfer" &&
                      "Havale / EFT"}
                    {completedOrder.paymentMethod === "cash_on_delivery" &&
                      "Kapıda Ödeme"}
                    {completedOrder.paymentMethod === "shopier" && "Shopier"}
                  </span>
                </div>
              </div>

              {completedOrder.paymentMethod === "transfer" && (
                <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm">
                  <p className="font-semibold text-amber-900 mb-3">
                    Havale / EFT Bilgileri:
                  </p>
                  <div className="space-y-2 text-amber-900">
                    <Row label="Banka" value={siteConfig.payment.bankName} />
                    <Row
                      label="Hesap Sahibi"
                      value={siteConfig.payment.accountHolder}
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs">IBAN</span>
                      <div className="flex items-center gap-2 bg-white rounded-lg p-2.5 border border-amber-300">
                        <code className="flex-1 text-xs md:text-sm font-mono break-all">
                          {siteConfig.payment.iban}
                        </code>
                        <button
                          type="button"
                          onClick={copyIban}
                          className="h-9 w-9 rounded-md flex items-center justify-center active:bg-amber-100 text-amber-800 flex-shrink-0"
                          aria-label="IBAN kopyala"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <Row label="Açıklama" value={completedOrder.orderNumber} />
                  </div>
                </div>
              )}

              {completedOrder.paymentMethod === "shopier" && (
                <div className="mt-5">
                  <a
                    href={siteConfig.payment.shopierLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="primary" size="xl" className="w-full">
                      Shopier ile Öde
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </a>
                </div>
              )}

              {completedOrder.paymentMethod === "cash_on_delivery" && (
                <div className="mt-5 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-900">
                  Ürününüz kapınıza teslim edildiğinde kuryeye nakit veya kart
                  ile ödeyebilirsiniz.
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link href="/">
                <Button variant="outline" size="lg" className="w-full">
                  <Home className="h-4 w-4 mr-1" />
                  Ana Sayfa
                </Button>
              </Link>
              <Link href="/urunler">
                <Button variant="primary" size="lg" className="w-full">
                  <Package className="h-4 w-4 mr-1" />
                  Alışverişe Devam
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </SiteShell>
    );
  }

  // ============ ÖDEME FORMU ============
  return (
    <SiteShell extraBottomPadding hideBottomNav>
      <div className="container py-4 md:py-8 lg:py-12">
        {/* Adım göstergesi */}
        <div className="mb-5 md:mb-8 flex items-center gap-2 text-xs md:text-sm">
          <Link href="/sepet" className="text-slate-500 hover:text-brand-700">
            Sepet
          </Link>
          <ArrowRight className="h-3 w-3 text-slate-400" />
          <span className="font-semibold text-brand-700">Bilgiler</span>
          <ArrowRight className="h-3 w-3 text-slate-400" />
          <span className="text-slate-400">Onay</span>
        </div>

        <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight mb-4 md:mb-8">
          Sipariş Bilgileri
        </h1>

        {/* Mobil sipariş özeti — kapalı/açık */}
        <div className="lg:hidden mb-5 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <button
            type="button"
            onClick={() => setSummaryOpen(!summaryOpen)}
            className="w-full px-4 py-3 flex items-center justify-between active:bg-slate-50"
          >
            <span className="font-medium text-slate-900 text-sm">
              Sipariş Özeti ({itemsWithProduct.length} ürün)
            </span>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-brand-700">
                {formatPrice(grandTotal)}
              </span>
              {summaryOpen ? (
                <ChevronUp className="h-4 w-4 text-slate-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-500" />
              )}
            </div>
          </button>
          {summaryOpen && (
            <div className="border-t border-slate-100 p-4 space-y-3">
              <ul className="space-y-3 max-h-60 overflow-y-auto">
                {itemsWithProduct.map((item) => {
                  const price = item.product.discountPrice ?? item.product.price;
                  return (
                    <li key={item.productId} className="flex gap-3">
                      <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-slate-50 border border-slate-200">
                        <Image
                          src={getProductImage(item.product.images)}
                          alt={item.product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-slate-900 line-clamp-2">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-brand-700 font-semibold mt-0.5">
                          {formatPrice(price * item.quantity)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <dl className="pt-3 border-t border-slate-100 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Ara toplam</dt>
                  <dd>{formatPrice(totalPrice)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Kargo</dt>
                  <dd>
                    {shipping === 0 ? (
                      <span className="text-emerald-600 font-medium">
                        Ücretsiz
                      </span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-[1fr_380px] gap-6 lg:gap-8"
        >
          {/* Sol form */}
          <div className="space-y-4 md:space-y-6">
            {/* Kişisel bilgiler */}
            <Section title="Kişisel Bilgiler">
              <div className="space-y-4">
                <Field label="İsim Soyisim *">
                  <Input
                    type="text"
                    placeholder="Ahmet Yılmaz"
                    value={form.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    autoComplete="name"
                    required
                  />
                </Field>
                <Field label="Telefon *">
                  <Input
                    type="tel"
                    inputMode="tel"
                    placeholder="05XX XXX XX XX"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    autoComplete="tel"
                    required
                  />
                </Field>
                <Field label="E-posta *">
                  <Input
                    type="email"
                    inputMode="email"
                    placeholder="ornek@email.com"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    autoComplete="email"
                    required
                  />
                </Field>
              </div>
            </Section>

            {/* Adres */}
            <Section title="Teslimat Adresi">
              <Field label="Adres *">
                <Textarea
                  placeholder="Mahalle, sokak, bina no, daire no, ilçe, il, posta kodu"
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  rows={4}
                  autoComplete="street-address"
                  required
                />
              </Field>
              <Field label="Sipariş Notu (opsiyonel)" className="mt-4">
                <Textarea
                  placeholder="Kargoya iletilmesini istediğiniz notlar..."
                  value={form.note}
                  onChange={(e) => update("note", e.target.value)}
                  rows={2}
                />
              </Field>
            </Section>

            {/* Ödeme yöntemi */}
            <Section title="Ödeme Yöntemi">
              <div className="space-y-2.5">
                <PaymentOption
                  selected={form.paymentMethod === "transfer"}
                  onClick={() => update("paymentMethod", "transfer")}
                  icon={Landmark}
                  title="Havale / EFT"
                  description="IBAN ile banka transferi"
                />
                <PaymentOption
                  selected={form.paymentMethod === "cash_on_delivery"}
                  onClick={() => update("paymentMethod", "cash_on_delivery")}
                  icon={Banknote}
                  title="Kapıda Ödeme"
                  description="Teslimat sırasında nakit veya kart"
                />
                <PaymentOption
                  selected={form.paymentMethod === "shopier"}
                  onClick={() => update("paymentMethod", "shopier")}
                  icon={CreditCard}
                  title="Shopier ile Online Ödeme"
                  description="Kredi/banka kartı, Papara"
                />
              </div>
            </Section>

            {/* Desktop submit */}
            <div className="hidden lg:block">
              <Button
                type="submit"
                size="xl"
                variant="primary"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? "Sipariş alınıyor..." : "Siparişi Tamamla"}
                {!submitting && <ArrowRight className="h-4 w-4 ml-1" />}
              </Button>
            </div>
          </div>

          {/* Sağ özet — desktop */}
          <aside className="hidden lg:block">
            <div className="lg:sticky lg:top-28 bg-white rounded-2xl border border-slate-200 p-6 shadow-card">
              <h2 className="font-display font-bold text-lg text-slate-900 mb-4">
                Sipariş Özeti
              </h2>

              <ul className="space-y-3 pb-4 border-b border-slate-100 max-h-72 overflow-y-auto">
                {itemsWithProduct.map((item) => {
                  const price = item.product.discountPrice ?? item.product.price;
                  return (
                    <li key={item.productId} className="flex gap-3">
                      <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-slate-50 border border-slate-200">
                        <Image
                          src={getProductImage(item.product.images)}
                          alt={item.product.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-slate-900 line-clamp-2">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-brand-700 font-semibold mt-0.5">
                          {formatPrice(price * item.quantity)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <dl className="space-y-3 py-4 border-b border-slate-100 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Ara toplam</dt>
                  <dd className="font-medium">{formatPrice(totalPrice)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Kargo</dt>
                  <dd className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-emerald-600">Ücretsiz</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </dd>
                </div>
              </dl>

              <div className="py-4 flex justify-between items-baseline">
                <span className="font-semibold text-slate-900">Toplam</span>
                <span className="font-display text-2xl font-bold text-brand-700">
                  {formatPrice(grandTotal)}
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>SSL ile güvenli sipariş</span>
              </div>
            </div>
          </aside>
        </form>

        {/* Mobil sticky alt CTA */}
        <div className="lg:hidden sticky-bottom-cta">
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-slate-500 leading-none">Toplam</p>
              <p className="font-display font-bold text-xl text-brand-700 leading-tight mt-0.5">
                {formatPrice(grandTotal)}
              </p>
            </div>
            <Button
              type="button"
              size="xl"
              variant="primary"
              onClick={() => {
                // Form submit'i tetikle
                const formEl = document.querySelector(
                  "form",
                ) as HTMLFormElement | null;
                formEl?.requestSubmit();
              }}
              disabled={submitting}
              className="flex-shrink-0"
            >
              {submitting ? "Gönderiliyor..." : "Siparişi Tamamla"}
            </Button>
          </div>
          <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3 w-3 text-emerald-600" />
            SSL ile güvenli ödeme
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

// ───────── Yardımcı bileşenler ─────────

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl md:rounded-2xl border border-slate-200 p-4 md:p-6">
      <h2 className="font-display font-bold text-base md:text-lg text-slate-900 mb-4 md:mb-5">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label className="mb-1.5 inline-block">{label}</Label>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

interface PaymentOptionProps {
  selected: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

function PaymentOption({
  selected,
  onClick,
  icon: Icon,
  title,
  description,
}: PaymentOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full text-left rounded-xl border-2 p-3.5 md:p-4 transition-all flex items-start gap-3 active:scale-[0.99]",
        selected
          ? "border-brand-600 bg-brand-50/40"
          : "border-slate-200 active:border-slate-300",
      )}
    >
      <div
        className={cn(
          "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
          selected ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600",
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-slate-900 text-sm md:text-base">
          {title}
        </p>
        <p className="text-xs md:text-sm text-slate-500 mt-0.5">
          {description}
        </p>
      </div>
      <div
        className={cn(
          "h-5 w-5 rounded-full border-2 shrink-0 flex items-center justify-center mt-1",
          selected ? "border-brand-600 bg-brand-600" : "border-slate-300",
        )}
      >
        {selected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
      </div>
    </button>
  );
}
