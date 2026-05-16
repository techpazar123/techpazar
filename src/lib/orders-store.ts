/**
 * Sipariş veri katmanı.
 * localStorage tabanlı; DB geçişinde bu dosyadaki fonksiyonlar değiştirilir.
 */

import { Order, OrderStatus } from "@/types";

const STORAGE_KEY = "techpazar_orders";

function isBrowser() {
  return typeof window !== "undefined";
}

function readAll(): Order[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

function persist(orders: Order[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function getAllOrders(): Order[] {
  return readAll().sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getOrderById(id: string): Order | undefined {
  return readAll().find((o) => o.id === id);
}

export function createOrder(order: Order): Order {
  const all = readAll();
  persist([order, ...all]);
  return order;
}

export function updateOrderStatus(
  id: string,
  status: OrderStatus
): Order | undefined {
  const all = readAll();
  const idx = all.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], status };
  persist(all);
  return all[idx];
}

export function deleteOrder(id: string): boolean {
  const all = readAll();
  const next = all.filter((o) => o.id !== id);
  if (next.length === all.length) return false;
  persist(next);
  return true;
}
