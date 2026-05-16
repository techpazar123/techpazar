"use client";

/**
 * Admin - Siparişler
 *
 * Gelen siparişleri listeler, detayını gösterir, durumlarını günceller.
 */

import { useEffect, useMemo, useState } from "react";
import {
  ShoppingBag,
  ChevronDown,
  ChevronUp,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  StickyNote,
  Trash2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { Card, Badge } from "@/components/ui/card";
import {
  Order,
  OrderStatus,
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
} from "@/types";
import {
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} from "@/lib/orders-store";
import { formatPrice, formatDate } from "@/lib/utils";

const STATUS_OPTIONS: OrderStatus[] = [
  "new",
  "preparing",
  "shipped",
  "completed",
  "cancelled",
];

const STATUS_COLORS: Record<OrderStatus, string> = {
  new: "bg-sky-100 text-sky-800",
  preparing: "bg-amber-100 text-amber-800",
  shipped: "bg-violet-100 text-violet-800",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-rose-100 text-rose-800",
};

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status]}`}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");

  function refresh() {
    setOrders(getAllOrders());
  }

  useEffect(() => {
    refresh();
    setHydrated(true);
  }, []);

  function handleStatusChange(orderId: string, status: OrderStatus) {
    updateOrderStatus(orderId, status);
    toast.success(`Sipariş durumu güncellendi: ${ORDER_STATUS_LABELS[status]}`);
    refresh();
  }

  function handleDelete(order: Order) {
    if (
      !confirm(`#${order.orderNumber} numaralı sipariş silinsin mi?`)
    )
      return;
    deleteOrder(order.id);
    toast.success("Sipariş silindi.");
    refresh();
  }

  const filtered = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  // İstatistikler
  const stats = useMemo(() => {
    const total = orders.length;
    const newCount = orders.filter((o) => o.status === "new").length;
    const totalRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);
    return { total, newCount, totalRevenue };
  }, [orders]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-brand-950">
          Siparişler
        </h1>
        <p className="text-slate-500 text-sm">
          Gelen siparişleri yönetin ve durumlarını güncelleyin.
        </p>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="text-sm text-slate-500">Toplam Sipariş</div>
          <div className="text-2xl font-bold text-brand-950 mt-1">
            {hydrated ? stats.total : "—"}
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-sm text-slate-500">Yeni Sipariş</div>
          <div className="text-2xl font-bold text-sky-600 mt-1">
            {hydrated ? stats.newCount : "—"}
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-sm text-slate-500">Toplam Ciro</div>
          <div className="text-2xl font-bold text-emerald-600 mt-1">
            {hydrated ? formatPrice(stats.totalRevenue) : "—"}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            İptal edilenler hariç
          </div>
        </Card>
      </div>

      {/* Filtre */}
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-700">Durum:</span>
          <Select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as OrderStatus | "all")
            }
            className="max-w-xs"
          >
            <option value="all">Tümü</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_LABELS[s]}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Liste */}
      {!hydrated ? (
        <Card className="p-12 text-center text-slate-500">Yükleniyor...</Card>
      ) : filtered.length === 0 ? (
        <Card className="p-12 text-center">
          <ShoppingBag className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">
            {orders.length === 0
              ? "Henüz sipariş yok. Müşteriler sipariş verdiğinde burada görünecek."
              : "Bu filtreyle eşleşen sipariş yok."}
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const open = expanded === order.id;
            return (
              <Card key={order.id} className="overflow-hidden">
                {/* Header */}
                <button
                  onClick={() => setExpanded(open ? null : order.id)}
                  className="w-full text-left p-4 md:p-5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="hidden md:flex w-10 h-10 rounded-lg bg-brand-50 items-center justify-center flex-shrink-0">
                      <ShoppingBag className="h-5 w-5 text-brand-700" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-brand-950">
                          #{order.orderNumber}
                        </span>
                        <StatusBadge status={order.status} />
                      </div>
                      <div className="text-sm text-slate-500 truncate">
                        {order.customer.fullName} • {formatDate(order.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right hidden sm:block">
                      <div className="font-semibold text-slate-900">
                        {formatPrice(order.total)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {order.items.length} ürün
                      </div>
                    </div>
                    {open ? (
                      <ChevronUp className="h-5 w-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Detail */}
                {open && (
                  <div className="border-t border-slate-100 p-4 md:p-5 bg-slate-50/50 space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      {/* Müşteri Bilgileri */}
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2 text-sm uppercase tracking-wide">
                          Müşteri Bilgileri
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <Phone className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <a
                              href={`tel:${order.customer.phone}`}
                              className="text-brand-800 hover:underline"
                            >
                              {order.customer.phone}
                            </a>
                          </div>
                          <div className="flex items-start gap-2">
                            <Mail className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <a
                              href={`mailto:${order.customer.email}`}
                              className="text-brand-800 hover:underline break-all"
                            >
                              {order.customer.email}
                            </a>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-700">
                              {order.customer.address}
                            </span>
                          </div>
                          <div className="flex items-start gap-2">
                            <CreditCard className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-700">
                              {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                            </span>
                          </div>
                          {order.note && (
                            <div className="flex items-start gap-2">
                              <StickyNote className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700 italic">
                                {order.note}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Ürünler */}
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2 text-sm uppercase tracking-wide">
                          Sipariş Edilen Ürünler
                        </h3>
                        <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100">
                          {order.items.map((item, i) => (
                            <div
                              key={i}
                              className="p-3 flex items-center justify-between gap-2 text-sm"
                            >
                              <div className="min-w-0">
                                <div className="font-medium text-slate-900 truncate">
                                  {item.productName}
                                </div>
                                <div className="text-xs text-slate-500">
                                  {item.quantity} adet × {formatPrice(item.price)}
                                </div>
                              </div>
                              <div className="font-semibold text-slate-900 flex-shrink-0">
                                {formatPrice(item.price * item.quantity)}
                              </div>
                            </div>
                          ))}
                          <div className="p-3 flex items-center justify-between bg-slate-50">
                            <span className="font-semibold text-slate-900">
                              Toplam
                            </span>
                            <span className="font-bold text-brand-950">
                              {formatPrice(order.total)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Aksiyon barı */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                          Durumu Değiştir:
                        </span>
                        <Select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(
                              order.id,
                              e.target.value as OrderStatus,
                            )
                          }
                          className="max-w-[200px]"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {ORDER_STATUS_LABELS[s]}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(order)}
                      >
                        <Trash2 className="h-4 w-4 mr-1 text-rose-500" />
                        <span className="text-rose-500">Siparişi Sil</span>
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {orders.length === 0 && hydrated && (
        <Card className="p-5 bg-amber-50 border-amber-200">
          <div className="flex items-start gap-3 text-sm">
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-amber-900">
              <strong>İpucu:</strong> Demo siparişler oluşturmak için siteyi
              ziyaret edip bir ürünü sepete ekleyebilir ve ödeme adımını
              tamamlayabilirsiniz. Siparişler otomatik olarak burada
              görünecektir.
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
