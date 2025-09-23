import { LocalSavePurchases } from "./local-save-purchases.ts";
import { mockPurchases } from "../../helpers/mocks/index.ts";
import { CacheStoreSpy } from "../../helpers/spies/index.ts";

describe("LocalSavePurchases", () => {
  it("should not delete or insert cache on sut.init", () => {
    const { cacheStore } = makeSut();
    expect(cacheStore.messages).toEqual([]);
  });

  it("should delete old cache on sut.save", async () => {
    const { cacheStore, sut } = makeSut();
    await sut.save(mockPurchases());
    expect(cacheStore.messages).toEqual([
      CacheStoreSpy.Messages.DELETE,
      CacheStoreSpy.Messages.INSERT
    ]);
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
    expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.DELETE]);
  });

  it("should insert new cache if delete succeeds", async () => {
    const { cacheStore, sut } = makeSut();
    const purchases = mockPurchases();
    await sut.save(purchases);
    expect(cacheStore.messages).toEqual([
      CacheStoreSpy.Messages.DELETE,
      CacheStoreSpy.Messages.INSERT
    ]);
    expect(cacheStore.insertKey).toBe('purchases');
    expect(cacheStore.insertValues).toEqual(purchases);
  });

  it("should throw if insert throws", async () => {
    const { cacheStore, sut } = makeSut();
    cacheStore.simulateInsertError();
    await expect(sut.save(mockPurchases())).rejects.toThrow();
    expect(cacheStore.messages).toEqual([
      CacheStoreSpy.Messages.DELETE,
      CacheStoreSpy.Messages.INSERT
    ]);
  });
});

function makeSut() {
  const cacheStore = new CacheStoreSpy();
  const sut = new LocalSavePurchases(cacheStore);
  return {
    sut,
    cacheStore,
  }
}

