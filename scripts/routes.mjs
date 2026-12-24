import fs from "node:fs";
const data = (name) =>
  JSON.parse(fs.readFileSync("server-api/data/" + name + ".json", "utf8"));
const groups = {
  Genel: [
    "/",
    "/search",
    "/explore",
    "/sale",
    "/contact",
    "/help",
    "/about",
    "/privacy",
    "/terms",
    "/returns",
  ],
  "Tarayıcı ve oturum": [
    "/register",
    "/login",
    "/reset",
    "/cart",
    "/account",
    "/account/favorites",
    "/account/addresses",
    "/account/orders",
    "/account/orders/sample01",
    "/account/reviews",
    "/checkout/address",
    "/checkout/shipping",
    "/checkout/payment",
    "/checkout/confirmation/sample01",
  ],
  Markalar: data("brands").map((b) => "/brands/" + b),
  Koleksiyonlar: data("categories").map((c) => "/collections/" + c.id),
  Ürünler: data("products").map((p) => "/products/" + p.id),
  "Tasarım örneği": ["/customize/adventure-quencher-travel-tumbler-30-oz"],
  İçerik: data("stories").map((s) => s.path),
};
const paths = Object.values(groups).flat();
if (new Set(paths).size !== paths.length) throw Error("Duplicate path");
const sections = data("sections");
for (const [key, item] of Object.entries(sections)) {
  if (
    !paths.includes(key) ||
    !item.targets.every((t) => paths.includes(t)) ||
    !item.photos.every((t) => fs.existsSync("public" + t))
  )
    throw Error(key);
}
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync(
  "docs/ROUTES.md",
  "# Sayfa adresleri\n\nSiparişler için örnek kayıt kullanılır. Ödeme adımları dolu sepet ve oturum gerektirir.\n" +
    Object.entries(groups)
      .map(
        ([name, routes]) =>
          "\n## " +
          name +
          " (" +
          routes.length +
          ")\n\n" +
          routes.map((x) => "- `" + x + "`").join("\n"),
      )
      .join("\n") +
    "\n",
);
console.log(paths.length, "paths");
if (process.argv.includes("--test")) {
  const queue = paths.slice(),
    failed = [];
  async function worker() {
    while (queue.length) {
      const path = queue.shift();
      try {
        const response = await fetch(
          "http://127.0.0.1:" + (process.env.TEST_PORT || "3100") + path,
          {
            signal: AbortSignal.timeout(15000),
          },
        );
        const body = await response.text();
        if (
          !response.ok ||
          body.includes("Could not load this section.") ||
          body.includes("Something went wrong") ||
          (!groups["Tarayıcı ve oturum"].includes(path) &&
            !body.includes("<h1"))
        )
          failed.push(path);
      } catch {
        failed.push(path);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  console.log("failed", failed.length, failed.slice(0, 30));
  if (failed.length) process.exitCode = 1;
}
