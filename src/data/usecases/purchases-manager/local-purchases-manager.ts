import type { LoadPurchases, SavePurchases } from "../../../domain/usecases/index.ts";
import type { CacheStore } from "../../protocols/cache/cache-store.ts";

export class LocalPurchasesManager implements SavePurchases, LoadPurchases {
  private readonly KEY = "purchases";

  constructor(
    private readonly cacheStore: CacheStore,
    private readonly currentDate: Date
  ) { }

  async save(purchases: SavePurchases.Params[]): Promise<void> {
    this.cacheStore.replace(this.KEY, {
      timestamp: this.currentDate,
      value: purchases
    });
  }

  async loadAll(): Promise<LoadPurchases.Result[]> {
    try {
      const cache = this.cacheStore.fetch(this.KEY);
      const maxAge = new Date(cache.timestamp);
      maxAge.setDate(maxAge.getDate() + 3);
      if (maxAge > this.currentDate) {
        return cache.value;
      } else {
        throw new Error();
      }
    } catch (error) {
      this.cacheStore.delete(this.KEY);
      return [];
    }
  }
}
