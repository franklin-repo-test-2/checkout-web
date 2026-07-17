import type { Order } from "./order";
export async function pay(o: Order) {
  // calls checkout-api
  return fetch("/api/checkout", { method: "POST", body: JSON.stringify(o) });
}
