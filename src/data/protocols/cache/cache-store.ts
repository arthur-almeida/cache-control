export interface CacheStore {
  delete: (key: string) => void;
  fetch: (key: string) => void;
  insert: (key: string, data: any) => void;
  replace: (key: string, data: any) => void;
}

