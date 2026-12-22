import { defineStore } from "pinia";
import type { Profile, Address, Order, Review } from "~/types";
export const useAuth = defineStore("auth", () => {
  const profile = ref<Profile | null>(null),
    addresses = ref<Address[]>([]),
    orders = ref<Order[]>([]),
    reviews = ref<Review[]>([]);
  return { profile, addresses, orders, reviews };
});
