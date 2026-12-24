import { initializeApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  getDoc,
  setDoc,
  terminate,
} from "firebase/firestore";
const app = initializeApp({ projectId: "demo-stanley", apiKey: "demo-key" });
const auth = getAuth(app),
  db = getFirestore(app);
connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
connectFirestoreEmulator(db, "127.0.0.1", 8080);
const email = "student@example.test",
  pass = "Classroom123!";
let result;
try {
  result = await createUserWithEmailAndPassword(auth, email, pass);
} catch (e) {
  if (e.code !== "auth/email-already-in-use") throw e;
  result = await signInWithEmailAndPassword(auth, email, pass);
}
const uid = result.user.uid;
const address = {
  name: "Demo Student",
  street: "1 Example Lane",
  city: "Seattle",
  state: "WA",
  zip: "98101",
};
const p = await (
  await fetch("http://127.0.0.1:3001/products?limit=1")
)
  .json()
  .then((r) => r.data[0]);
const order = {
  id: "sample01",
  date: "2026-01-01",
  shipping: "Standard",
  address,
  total: p.price + 5,
  items: [
    {
      title: p.title,
      id: p.id,
      price: p.price,
      quantity: 1,
      color: p.colors[0],
      image: p.gallery[0],
    },
  ],
};
for (const [key, value] of Object.entries({
  users: { uid, email, name: address.name },
  orders: [order],
  addresses: [address],
  favorites: [],
  carts: [],
  reviews: [],
})) {
  const target = doc(db, key, uid);
  if (!(await getDoc(target)).exists()) await setDoc(target, { value });
  const record = (await getDoc(target)).data()?.value;
  if (key === "users" ? record?.uid !== uid : !Array.isArray(record))
    throw new Error("Unexpected record in " + key);
  try {
    await getDoc(doc(db, key, "another-account"));
    throw new Error("Access not restricted for " + key);
  } catch (e) {
    if (e.code !== "permission-denied") throw e;
  }
}
console.log("Demo account and six owner-only collections verified");
await terminate(db);
process.exit(0);
