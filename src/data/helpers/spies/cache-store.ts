import type { SavePurchases } from "../../../domain/usecases/index.ts";
import type { CacheStore } from "../../protocols/cache/index.ts";

export class CacheStoreSpy implements CacheStore {
  messages: CacheStoreSpy.Messages[] = [];
  deleteKey: string = "";
  fetchKey: string = "";
  insertKey: string = "";
  insertValues: SavePurchases.Params[] = [];
  fetchResult: any;

  public delete(key: string): void {
    this.messages.push(CacheStoreSpy.Messages.DELETE);
    this.deleteKey = key;
  }

  public fetch(key: string): any {
    this.messages.push(CacheStoreSpy.Messages.FETCH);
    this.fetchKey = key;
    return this.fetchResult;
  }

  public insert(key: string, data: any): void {
    this.messages.push(CacheStoreSpy.Messages.INSERT);
    this.insertKey = key;
    this.insertValues = data;
  }

  public replace(key: string, data: any): void {
    this.delete(key);
    this.insert(key, data);
  }

  public simulateDeleteError(): void {
    vitest.spyOn(CacheStoreSpy.prototype, "delete").mockImplementationOnce(() => {
      this.messages.push(CacheStoreSpy.Messages.DELETE);
      throw new Error();
    });
  }

  public simulateFetchError(): void {
    vitest.spyOn(CacheStoreSpy.prototype, "fetch").mockImplementationOnce(() => {
      this.messages.push(CacheStoreSpy.Messages.FETCH);
      throw new Error();
    });
  }

  public simulateInsertError(): void {
    vitest.spyOn(CacheStoreSpy.prototype, "insert").mockImplementationOnce(() => {
      this.messages.push(CacheStoreSpy.Messages.INSERT);
      throw new Error();
    });
  }
}

export namespace CacheStoreSpy {
  export enum Messages {
    DELETE,
    FETCH,
    INSERT
  }
}
