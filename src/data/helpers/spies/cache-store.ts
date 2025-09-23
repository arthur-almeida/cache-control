import type { SavePurchases } from "../../../domain/usecases/index.ts";
import type { CacheStore } from "../../protocols/cache/index.ts";

export class CacheStoreSpy implements CacheStore {
  deleteCallsCount = 0;
  insertCallsCount = 0;
  deleteKey: string = "";
  insertKey: string = "";
  insertValues: SavePurchases.Params[] = [];

  public delete(key: string): void {
    this.deleteCallsCount++;
    this.deleteKey = key;
  }

  public insert(key: string, data: any): void {
    this.insertCallsCount++;
    this.insertKey = key;
    this.insertValues = data;
  }

  public simulateDeleteError(): void {
    vitest.spyOn(CacheStoreSpy.prototype, "delete").mockImplementationOnce(() => { throw new Error() });
  }

  public simulateInsertError(): void {
    vitest.spyOn(CacheStoreSpy.prototype, "insert").mockImplementationOnce(() => { throw new Error() });
  }
}

