import type { Purchase } from "../models/purchase.ts";

export interface SavePurchases {
  save: (purchases: SavePurchases.Params[]) => Promise<void>;
}

export namespace SavePurchases {
  export type Params = Purchase;
}
