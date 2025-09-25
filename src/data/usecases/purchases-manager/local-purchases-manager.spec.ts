import { time } from "console";
import { mockPurchases } from "../../helpers/mocks/index.ts";
import { CacheStoreSpy } from "../../helpers/spies/index.ts";
import { LocalPurchasesManager } from "./local-purchases-manager.ts";

describe("LocalPurchasesManager", () => {
  describe(".save()", () => {
    it("should not delete or insert cache on sut.init", () => {
      const { cacheStore } = makeSut();
      expect(cacheStore.messages).toEqual([]);
    });

    it("should not insert new cache if delete fails", async () => {
      const { cacheStore, sut } = makeSut();
      cacheStore.simulateDeleteError();
      await expect(sut.save(mockPurchases())).rejects.toThrow();
      expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.DELETE]);
    });

    it("should insert new cache if delete succeeds", async () => {
      const timestamp = new Date();
      const { cacheStore, sut } = makeSut(timestamp);
      const purchases = mockPurchases();
      await sut.save(purchases);
      expect(cacheStore.messages).toEqual([
        CacheStoreSpy.Messages.DELETE,
        CacheStoreSpy.Messages.INSERT
      ]);
      expect(cacheStore.deleteKey).toBe('purchases');
      expect(cacheStore.insertKey).toBe('purchases');
      expect(cacheStore.insertValues).toStrictEqual({
        timestamp,
        value: purchases
      });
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

  describe(".loadAll()", () => {
    it("should not delete or insert cache on sut.init", () => {
      const { cacheStore } = makeSut();
      expect(cacheStore.messages).toEqual([]);
    });

    it("should return empty list if load fails", async () => {
      const { cacheStore, sut } = makeSut();
      cacheStore.simulateFetchError();
      const purchases = await sut.loadAll();
      expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.FETCH, CacheStoreSpy.Messages.DELETE]);
      expect(cacheStore.deleteKey).toBe('purchases');
      expect(purchases).toEqual([]);
    });

    it("should return a list of purchases if cache is less than 3 days old", async () => {
      const currentDate = new Date();
      const timestamp = new Date(currentDate);
      timestamp.setDate(timestamp.getDate() - 3);
      timestamp.setSeconds(timestamp.getSeconds() + 1);
      const { cacheStore, sut } = makeSut(timestamp);
      cacheStore.fetchResult = {
        timestamp,
        value: mockPurchases(),
      };
      const purchases = await sut.loadAll();
      expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.FETCH]);
      expect(cacheStore.fetchKey).toBe('purchases');
      expect(purchases).toEqual(cacheStore.fetchResult.value);
    });

    it("should return an empty list if cache is more than 3 days old", async () => {
      const currentDate = new Date();
      const timestamp = new Date(currentDate);
      timestamp.setDate(timestamp.getDate() - 3);
      timestamp.setSeconds(timestamp.getSeconds() - 1);
      const { cacheStore, sut } = makeSut(currentDate);
      cacheStore.fetchResult = {
        timestamp,
        value: mockPurchases(),
      };
      const purchases = await sut.loadAll();
      expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.FETCH, CacheStoreSpy.Messages.DELETE]);
      expect(cacheStore.fetchKey).toBe('purchases');
      expect(cacheStore.deleteKey).toBe('purchases');
      expect(purchases).toEqual([]);
    });

    it("should return an empty list if cache is 3 days old", async () => {
      const currentDate = new Date();
      const timestamp = new Date(currentDate);
      timestamp.setDate(timestamp.getDate() - 3);
      const { cacheStore, sut } = makeSut(currentDate);
      cacheStore.fetchResult = {
        timestamp,
        value: mockPurchases(),
      };
      const purchases = await sut.loadAll();
      expect(cacheStore.messages).toEqual([CacheStoreSpy.Messages.FETCH, CacheStoreSpy.Messages.DELETE]);
      expect(cacheStore.fetchKey).toBe('purchases');
      expect(cacheStore.deleteKey).toBe('purchases');
      expect(purchases).toEqual([]);
    });

  });
});

function makeSut(timestamp = new Date()) {
  const cacheStore = new CacheStoreSpy();
  const sut = new LocalPurchasesManager(cacheStore, timestamp);
  return {
    sut,
    cacheStore,
  }
}

