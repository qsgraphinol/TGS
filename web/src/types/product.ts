export type CollectionKey = "msingi" | "nguzo" | "anga" | "mwanga" | "uhai";

export interface Collection {
  key: CollectionKey;
  name: string;
  meaning: string;
  type: string;
  blurb: string;
}

export interface Product {
  id: string;
  collection: CollectionKey;
  name: string;
  form: string;
  sizes: string[];
  price: string;
  desc: string;
  use: string;
}
