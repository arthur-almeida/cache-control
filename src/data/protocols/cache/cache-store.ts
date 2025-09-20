export interface CacheStore {
  delete: (key: string) => void;
  insert: (key: string, data: any) => void;
}

