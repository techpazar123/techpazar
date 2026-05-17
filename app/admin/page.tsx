"use client";

/**
 * Admin Dashboard - /admin
 *
 * Admin paneline girişin ana sayfası. Hızlı istatistikler ve hızlı erişim
 * kartları içerir. Layout (admin/layout.tsx) zaten auth guard'ı yaptığı için
 * burada tekrar kontrol etmeye gerek yok — ancak login sayfasından farklı
 * olarak bu sayfa korunmalı: layout.tsx zaten /admin/login dışındaki tüm
 * sayfaları korur.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Star,
} from "lucide-react";
import { Card, Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getAllProducts } from "@/lib/products-store";
import { getAllOrders } from "@/lib/orders-store";
import { Product, Order, ORDER_STATUS_LABELS } from "@/types";
import { formatPrice, formatDate } from "@/lib/utils";
import { getProductImage } from "@/lib/image-utils";
import { siteConfig } from "@/lib/config";

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProducts(getAllProducts());
    setOrders(getAllOrders());
    setHydrated(true);
  }, []);

  // İstatistikler
  const totalProducts = products.length;
  const outOfStock = products.filter((p) => p.stock === 0).length;
  const featuredCount = products.filter((p) => p.featured).length;

  const totalOrders = orders.length;
  const newOrders = orders.filter((o) => o.status === "new").length;
  const preparingOrders = orders.filter((o) => o.status === "preparing").length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const cancelledOrders = orders.filter((o) => o.status === "cancelled").length;

  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  // Son 5 sipariş
  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const statusColors: Record<string, string> = {
    new: "bg-sky-100 text-sky-800",
    preparing: "bg-amber-100 text-amber-800",
    shipped: "bg-violet-100 text-violet-800",
    completed: "bg-emerald-100 text-emerald-800",
    cancelled: "bg-rose-100 text-rose-800",
  };

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-950">
          Hoş geldiniz 👋
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          {siteConfig.name} yönetim paneline genel bakış
        </p>
      </div>

      {/* Hızlı aksiyon kartları */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/admin/products/new" className="group">
          <Card className="p-5 hover:border-brand-300 hover:shadow-card transition-all cursor-pointer h-full">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center mb-3">
                  <Plus className="h-5 w-5 text-brand-700" />
                </div>
                <h3 className="font-semibold text-brand-950">Yeni Ürün Ekle</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Kataloğa yeni ürün ekleyin
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-brand-700 group-hover:translate-x-1 transition-all" />
            </div>
          </Card>
        </Link>

        <Link href="/admin/orders" className="group">
          <Card className="p-5 hover:border-brand-300 hover:shadow-card transition-all cursor-pointer h-full">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center mb-3">
                  <ShoppingBag className="h-5 w-5 text-sky-700" />
                </div>
                <h3 className="font-semibold text-brand-950">
                  Siparişleri Yönet
                  {hydrated && newOrders > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-rose-500 text-white text-xs font-bold">
                      {newOrders}
                    </span>
                  )}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Gelen siparişleri görüntüleyin
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-brand-700 group-hover:translate-x-1 transition-all" />
            </div>
          </Card>
        </Link>
      </div>

      {/* İstatistik grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Toplam Ciro"
          value={hydrated ? formatPrice(totalRevenue) : "—"}
          icon={<TrendingUp className="h-5 w-5" />}
          color="emerald"
          hint="İptal edilenler hariç"
        />
        <StatCard
          label="Toplam Sipariş"
          value={hydrated ? totalOrders.toString() : "—"}
          icon={<ShoppingBag className="h-5 w-5" />}
          color="sky"
          hint={`${newOrders} yeni`}
        />
        <StatCard
          label="Toplam Ürün"
          value={hydrated ? totalProducts.toString() : "—"}
          icon={<Package className="h-5 w-5" />}
          color="brand"
          hint={`${featuredCount} öne çıkan`}
        />
        <StatCard
          label="Stokta Yok"
          value={hydrated ? outOfStock.toString() : "—"}
          icon={<XCircle className="h-5 w-5" />}
          color="rose"
          hint={outOfStock > 0 ? "Dikkat gerekli" : "Hepsi stokta"}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Sipariş durumu özeti */}
        <Card className="p-5 lg:col-span-1">
          <h2 className="font-semibold text-brand-950 mb-4">Sipariş Durumu</h2>
          {!hydrated ? (
            <div className="text-sm text-slate-500">Yükleniyor...</div>
          ) : totalOrders === 0 ? (
            <div className="text-sm text-slate-500">Henüz sipariş yok.</div>
          ) : (
            <div className="space-y-3">
              <StatusRow
                icon={<Clock className="h-4 w-4 text-sky-600" />}
                label="Yeni"
                count={newOrders}
                total={totalOrders}
              />
              <StatusRow
                icon={<Clock className="h-4 w-4 text-amber-600" />}
                label="Hazırlanıyor"
                count={preparingOrders}
                total={totalOrders}
              />
              <StatusRow
                icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                label="Tamamlandı"
                count={completedOrders}
                total={totalOrders}
              />
              <StatusRow
                icon={<XCircle className="h-4 w-4 text-rose-600" />}
                label="İptal"
                count={cancelledOrders}
                total={totalOrders}
              />
            </div>
          )}
        </Card>

        {/* Son siparişler */}
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-brand-950">Son Siparişler</h2>
            <Link href="/admin/orders">
              <Button variant="ghost" size="sm">
                Tümünü Gör
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          {!hydrated ? (
            <div className="text-sm text-slate-500">Yükleniyor...</div>
          ) : recentOrders.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm text-slate-500">
                Henüz sipariş yok. Müşteriler sipariş verince burada görünecek.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 -mx-2">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="px-2 py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-semibold text-brand-900">
                        #{order.orderNumber}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[order.status]}`}
                      >
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      {order.customer.fullName} • {formatDate(order.createdAt)}
                    </div>
                  </div>
                  <div className="font-semibold text-slate-900 flex-shrink-0">
                    {formatPrice(order.total)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Öne çıkan ürünler özeti */}
      {hydrated && featuredCount > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-brand-950 flex items-center gap-2">
              <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
              Öne Çıkan Ürünler ({featuredCount})
            </h2>
            <Link href="/admin/products">
              <Button variant="ghost" size="sm">
                Tümünü Gör
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {products
              .filter((p) => p.featured)
              .slice(0, 4)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/admin/products/${p.id}/edit`}
                  className="group flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getProductImage(p.images)}
                    alt={p.name}
                    className="w-12 h-12 rounded-md object-cover bg-slate-100 flex-shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate group-hover:text-brand-700">
                      {p.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatPrice(p.discountPrice ?? p.price)}
                      {p.stock === 0 && (
                        <Badge variant="soldout" className="ml-2">
                          Stokta Yok
                        </Badge>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </Card>
      )}
    </div>
  );
}

// — Yardımcı bileşenler —

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: "emerald" | "sky" | "brand" | "rose";
  hint?: string;
}

function StatCard({ label, value, icon, color, hint }: StatCardProps) {
  const colorClasses: Record<StatCardProps["color"], string> = {
    emerald: "bg-emerald-100 text-emerald-700",
    sky: "bg-sky-100 text-sky-700",
    brand: "bg-brand-100 text-brand-700",
    rose: "bg-rose-100 text-rose-700",
  };
  return (
    <Card className="p-4 md:p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <div className="text-xs text-slate-500 font-medium uppercase tracking-wide">
        {label}
      </div>
      <div className="text-xl md:text-2xl font-bold text-brand-950 mt-1">
        {value}
      </div>
      {hint && <div className="text-xs text-slate-400 mt-1">{hint}</div>}
    </Card>
  );
}

interface StatusRowProps {
  icon: React.ReactNode;
  label: string;
  count: number;
  total: number;
}

function StatusRow({ icon, label, count, total }: StatusRowProps) {
  const pct = total === 0 ? 0 : (count / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-slate-700">{label}</span>
        </div>
        <span className="font-semibold text-slate-900">{count}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-600 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
