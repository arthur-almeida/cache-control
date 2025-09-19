import type { CacheStore } from "../../protocols/cache/cache-store.ts";

export class LocalSavePurchases {
  constructor(private readonly cacheStore: CacheStore) { }

  async save(): Promise<void> {
    this.cacheStore.delete("purchases");
    this.cacheStore.insert("purchases");
  }
}
