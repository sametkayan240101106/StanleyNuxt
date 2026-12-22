export function useMeta(title: () => string) {
  const heading = () => title() + " | Stanley 1913",
    description = () =>
      "Explore " +
      title() +
      " in the Stanley classroom store. Discover bottles, gear and drinkware.";
  useSeoMeta({
    title: heading,
    description,
    ogDescription: description,
    ogTitle: heading,
    ogType: "website",
    ogImage: "/stanley.svg",
    robots: "noindex,nofollow",
  });
}
