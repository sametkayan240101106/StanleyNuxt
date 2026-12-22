export interface Product {
  id: string;
  title: string;
  price: number;
  brand: string;
  gallery: string[];
  colors: string[];
  variants?: { color: string; image: string }[];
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
