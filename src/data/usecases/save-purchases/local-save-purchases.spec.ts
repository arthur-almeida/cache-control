import { LocalSavePurchases } from "./local-save-purchases.ts";
import type { CacheStore } from "../../protocols/cache/index.ts";
import type { SavePurchases } from "../../../domain/usecases/save-purchase.ts";

describe("LocalSavePurchases", () => {
  it("should not delete cache on sut.init", () => {
    const { cacheStore } = makeSut();
    expect(cacheStore.deleteCallsCount).toBe(0);
  });

  it("should delete old cache on sut.save", async () => {
    const { cacheStore, sut } = makeSut();
    await sut.save(mockPurchases());
    expect(cacheStore.deleteCallsCount).toBe(1);
  });

  it("should call delete with correct key", async () => {
    const { cacheStore, sut } = makeSut();
    await sut.save(mockPurchases());
    expect(cacheStore.deleteKey).toBe('purchases');
  });

  it("should not insert new cache if delete fails", async () => {
    const { cacheStore, sut } = makeSut();
    cacheStore.simulateDeleteError();
    await expect(sut.save(mockPurchases())).rejects.toThrow();
    expect(cacheStore.insertCallsCount).toBe(0);
  });

  it("should insert new cache if delete succeeds", async () => {
    const { cacheStore, sut } = makeSut();
    const purchases = mockPurchases();
    await sut.save(purchases);
    expect(cacheStore.deleteCallsCount).toBe(1);
    expect(cacheStore.insertCallsCount).toBe(1);
    expect(cacheStore.insertKey).toBe('purchases');
    expect(cacheStore.insertValues).toEqual(purchases);
  });

  it("should throw if insert throws", async () => {
    const { cacheStore, sut } = makeSut();
    cacheStore.simulateInsertError();
    await expect(sut.save(mockPurchases())).rejects.toThrow();
    expect(cacheStore.insertCallsCount).toBe(0);
  });
});

class CacheStoreSpy implements CacheStore {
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

function makeSut() {
  const cacheStore = new CacheStoreSpy();
  const sut = new LocalSavePurchases(cacheStore);
  return {
    sut,
    cacheStore,
  }
}

function mockPurchases(): SavePurchases.Params[] {
  return [
    { id: '1', date: new Date(), value: 1 },
    { id: '2', date: new Date(), value: 2 },
  ]
}
