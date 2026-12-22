export interface Product {
  id: string;
  title: string;
  price: number;
  brand: string;
  gallery: string[];
  colors: string[];
  variants?: HomeColor[];
}
export interface Category {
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
export interface Line {
  id: string;
  title: string;
  price: number;
  color: string;
  image: string;
  quantity: number;
}
export interface Address {
  name: string;
  street: string;
  city: string;
  zip: string;
}
export interface Order {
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
  uid: string;
  email: string;
  name: string;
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
export interface Detail {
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
export interface HomeGiftCard {
  id: string;
  title: string;
  size: string;
  color: string;
  price: number;
  compareAt?: number;
  swatches: HomeColor[];
}
export interface HomeLayout {
  teasers: { title: string; items: HomeImageLink[] }[];
  heroes: HomeHero[];
  lifestyle: HomeImageLink[];
  cards: HomeGiftCard[];
  services: { image: string; title: string; copy: string }[];
  ticker: string;
  promos: { title: string; to: string }[];
}
