export interface SavePurchases {
  save: (purchases: SavePurchases.Params[]) => Promise<void>;
}

namespace SavePurschaces {
  export type Params = {
    id: string;
    date: Date;
    value: number;
  };
}
