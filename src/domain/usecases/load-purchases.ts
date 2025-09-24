import type { Purchase } from "../models/purchase.ts";

export interface LoadPurchases {
  loadAll: () => Promise<LoadPurchases.Result[]>;
}

export namespace LoadPurchases {
  export type Result = Purchase;
}
