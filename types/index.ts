export interface CompanyPage {
  title: string;
  intro: string;
  hero?: boolean;
  feed?: string;
  sections: [string, string, string?, string?][];
}
export interface ProductRating {
  rating?: number;
  reviewCount?: number;
}
export interface Product extends ProductRating {
  id: string;
  title: string;
  price: number;
  brand: string;
  gallery: string[];
  colors: string[];
  variants?: HomeColor[];
}
export interface Category {
  showcase?: {
    colors: Record<string, string | undefined>;
    image?: string;
    note?: string;
    similar: boolean;
  };
  id: string;
  title: string;
  items: string[];
}
export interface Banner {
  wide: string;
  small: string;
}
export interface Story {
  path: string;
  title: string;
  images: string[];
}
export interface Feature extends Story {
  picks: Product[];
  links: { title: string; path: string }[];
}
export interface Personalization {
  text: string;
  font: "Classic" | "Bold" | "Serif" | "Script";
  ink: "Graphite" | "Silver" | "Gold" | "White" | "Berry";
  vertical: boolean;
  x: number;
  y: number;
}
export interface Line {
  design?: Personalization;
  id: string;
  title: string;
  price: number;
  color: string;
  image: string;
  quantity: number;
}
export interface Address {
  state?: string;
  company?: string;
  apt?: string;
  name: string;
  street: string;
  city: string;
  zip: string;
}
export interface Order {
  placedAt?: string;
  discount?: number;
  fee?: number;
  id: string;
  date: string;
  items: Line[];
  total: number;
  address: Address;
  shipping: string;
}
export interface Review {
  id: string;
  title: string;
  stars: number;
  body: string;
}
export interface Profile {
  contactEmail?: string;
  demoPayment?: boolean;
  uid: string;
  email: string;
  name: string;
}
export type FilterKey = "kind" | "size" | "color" | "priceRange";
export type CatalogFilters = Record<FilterKey, string[]>;
export interface CatalogResult extends Result<Product> {
  collection?: {
    title: string;
    image?: string;
    note?: string;
    similar: boolean;
  };
  facets: CatalogFilters[];
}
export interface Result<T> {
  data: T[];
  total: number;
}
export interface Home {
  banners: Banner[];
  tiles: string[];
  picks: Product[];
  gifts: Product[];
  layout?: HomeLayout;
}
export interface ProductInfo {
  crumbs: { id: string; title: string }[];
  sizes: { id: string; title: string }[];
  copy: string[];
  features: string[];
  specs: { title: string; value: string }[];
  options: {
    color: string;
    group: string;
    sku: string;
    variant: string;
    custom: boolean;
    stock: boolean;
    photos?: string[];
  }[];
  gallery: string[];
}
export interface Detail {
  info: ProductInfo;
  stars: Product[];
  product: Product;
  related: Product[];
}
export interface Filters {
  q: string;
  category: string;
  sort: string;
  brand: string;
  page: number;
  max: number;
}
export type Panel =
  | "account"
  | "cart"
  | "menu"
  | "login"
  | "filters"
  | "address"
  | "preview"
  | "search"
  | "region"
  | "";
export interface HomeImageLink {
  image: string;
  to: string;
  title: string;
}
export interface HomeHero extends Banner {
  title: string;
  copy: string;
  to: string;
  logo: string;
  align: string;
}
export interface HomeColor {
  swatchColor?: string;
  swatchImage?: string;
  available?: boolean;
  badge?: string;
  color: string;
  image: string;
  price?: number;
  compareAt?: number;
}
export interface HomeGiftCard extends ProductRating {
  id: string;
  title: string;
  size: string;
  color: string;
  price: number;
  compareAt?: number;
  swatches: HomeColor[];
}
export interface HomeFeature {
  title: string;
  eyebrow: string;
  wide: string;
  small: string;
  items: HomeImageLink[];
}
export interface HomeLayout {
  feature: HomeFeature;
  teasers: { title: string; items: HomeImageLink[] }[];
  heroes: HomeHero[];
  lifestyle: HomeImageLink[];
  cards: HomeGiftCard[];
  services: { image: string; title: string; copy: string }[];
  ticker: string;
  promos: { title: string; to: string }[];
}
