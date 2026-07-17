import type { Order } from "./order";
export async function pay(o: Order) {
  // calls checkout-api
  return fetch("/api/checkout", { method: "POST", body: JSON.stringify(o) });
}

// backend contract: franklin-repo-test-2/checkout-api POST /api/checkout
