import type { SavePurchases } from "../../../domain/usecases/save-purchase.ts";
import type { CacheStore } from "../../protocols/cache/cache-store.ts";

export class LocalSavePurchases implements SavePurchases {
  constructor(private readonly cacheStore: CacheStore) { }

  async save(purchases: SavePurchases.Params[]): Promise<void> {
    this.cacheStore.delete("purchases");
    this.cacheStore.insert("purchases", purchases);
  }
}
