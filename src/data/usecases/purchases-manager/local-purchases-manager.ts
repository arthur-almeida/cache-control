import type { SavePurchases } from "../../../domain/usecases/index.ts";
import type { CacheStore } from "../../protocols/cache/cache-store.ts";

export class LocalPurchasesManager implements SavePurchases {
  constructor(
    private readonly cacheStore: CacheStore,
    private readonly timestamp: Date
  ) { }

  async save(purchases: SavePurchases.Params[]): Promise<void> {
    this.cacheStore.replace("purchases", {
      timestamp: this.timestamp,
      value: purchases
    });
  }
}
