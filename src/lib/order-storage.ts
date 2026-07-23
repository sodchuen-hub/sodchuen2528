import { CheckoutFormData } from "./checkout-schema";

export type PendingOrder = {
  customer: CheckoutFormData;
  items: { productId: string; name: string; price: number; quantity: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: string | null;
};

export type CompletedOrder = PendingOrder & {
  orderId: string;
  paidAt: string;
};

const PENDING_KEY = "sodchuen2528_pending_order_v1";
const LAST_ORDER_KEY = "sodchuen2528_last_order_v1";

export function setPendingOrder(order: PendingOrder) {
  localStorage.setItem(PENDING_KEY, JSON.stringify(order));
}

export function getPendingOrder(): PendingOrder | null {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearPendingOrder() {
  localStorage.removeItem(PENDING_KEY);
}

export function setLastOrder(order: CompletedOrder) {
  localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
}

export function getLastOrder(): CompletedOrder | null {
  try {
    const raw = localStorage.getItem(LAST_ORDER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
