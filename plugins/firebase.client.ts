import { mergeGuest, readGuest } from "~/lib/guest";
import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDoc,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import type { Order, Line, Product, Review, Address } from "~/types";
export default defineNuxtPlugin(async () => {
  const c = useRuntimeConfig().public;
  if (
    String(c.emulate) !== "true" &&
    (c.firebaseProject.startsWith("demo-") ||
      c.firebaseKey === "demo-key" ||
      c.firebaseApp === "demo-app")
  )
    throw new Error("Configure Firebase before disabling the local emulators.");
  const fresh = !getApps().length;
  const app =
    getApps()[0] ||
    initializeApp({
      apiKey: c.firebaseKey,
      projectId: c.firebaseProject,
      appId: c.firebaseApp,
      authDomain: c.firebaseProject + ".firebaseapp.com",
    });
  const auth = getAuth(app),
    db = getFirestore(app);
  if (fresh && String(c.emulate) === "true") {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", {
      disableWarnings: true,
    });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  const user = useAuth(),
    cart = useCart(),
    fav = useFavorites(),
    ui = useUi();
  let active = "",
    version = 0;
  const guest = () => {
    cart.lines = readGuest<Line>(localStorage.getItem("guestCart"));
    fav.items = readGuest<Product>(localStorage.getItem("guestLikes"));
  };
  const sources = {
    users: () => user.profile,
    carts: () => cart.lines,
    favorites: () => fav.items,
    addresses: () => user.addresses,
    reviews: () => user.reviews,
    orders: () => user.orders,
  };
  for (const [key, read] of Object.entries(sources))
    watch(
      () => JSON.stringify(read()),
      (s) => {
        if (active && active === auth.currentUser?.uid) {
          setDoc(doc(db, key, active), { value: JSON.parse(s) }).catch(() =>
            ui.notify("Save failed. Check Firebase."),
          );
        } else if (!auth.currentUser && ["carts", "favorites"].includes(key))
          localStorage.setItem(key === "carts" ? "guestCart" : "guestLikes", s);
      },
      { flush: "sync" },
    );
  let pending: Promise<void> = Promise.resolve();
  async function sync() {
    const n = ++version;
    active = "";
    const u = auth.currentUser;
    user.profile = null;
    user.addresses = [];
    user.reviews = [];
    user.orders = [];
    if (!u) {
      guest();
      return;
    }
    cart.lines = [];
    fav.items = [];
    const read = async <T>(key: string, initial: T): Promise<T> => {
      const ref = doc(db, key, u.uid),
        snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, { value: initial });
        return initial;
      }
      return snap.data().value as T;
    };
    const [profile, lines, likes, addresses, reviews, orders] =
      await Promise.all([
        read("users", {
          uid: u.uid,
          email: u.email || "",
          name: u.email?.split("@")[0] || "Member",
        }),
        read<Line[]>("carts", []),
        read<Product[]>("favorites", []),
        read<Address[]>("addresses", []),
        read<Review[]>("reviews", []),
        read<Order[]>("orders", []),
      ]);
    if (n !== version) return;
    const guestLines = readGuest<Line>(localStorage.getItem("guestCart"));
    const guestLikes = readGuest<Product>(localStorage.getItem("guestLikes"));
    if (guestLines.length || guestLikes.length) {
      mergeGuest(lines, likes, guestLines, guestLikes);
      const batch = writeBatch(db);
      if (guestLines.length)
        batch.set(doc(db, "carts", u.uid), { value: lines });
      if (guestLikes.length)
        batch.set(doc(db, "favorites", u.uid), { value: likes });
      await batch.commit();
      if (n !== version) return;
    }
    Object.assign(user, { profile, addresses, reviews, orders });
    cart.lines = lines;
    fav.items = likes;
    localStorage.removeItem("guestCart");
    localStorage.removeItem("guestLikes");
    active = u.uid;
  }
  await new Promise<void>((resolve) =>
    onAuthStateChanged(auth, () => {
      pending = sync()
        .catch(() => {
          ui.notify("Could not load your account");
        })
        .finally(resolve);
    }),
  );
  return {
    provide: {
      identity: async (mode: string, email = "", password = "") => {
        if (mode === "reset") return sendPasswordResetEmail(auth, email);
        if (mode === "logout") await signOut(auth);
        else
          await (
            mode === "login"
              ? signInWithEmailAndPassword
              : createUserWithEmailAndPassword
          )(auth, email, password);
        await nextTick();
        await pending;
        if (mode !== "logout" && !user.profile)
          throw new Error("Profile unavailable");
      },
    },
  };
});
