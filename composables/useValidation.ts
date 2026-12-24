import type { Address } from "~/types";
export const useValidation = () => ({
  identity: (email: string, password: string, mode: string) =>
    !/^\S+@\S+\.\S+$/.test(email)
      ? "Enter a valid email"
      : mode !== "reset" && password.length < 8
        ? "Use at least eight characters"
        : "",
  address: (a: Address) =>
    [a.name, a.city, a.street, a.zip].some((v) => !v.trim()) ||
    !/^\d{5}$/.test(a.zip)
      ? "Complete every field and enter a 5 digit ZIP code"
      : "",
  payment: (confirmed: boolean, method: string) =>
    !confirmed || !method ? "Choose a simulation and confirm your order" : "",
});
