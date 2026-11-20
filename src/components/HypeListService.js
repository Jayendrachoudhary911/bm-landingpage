import { db } from "../firebase";
import { collection, doc, setDoc, addDoc, arrayUnion, serverTimestamp } from "firebase/firestore";

/**
 * Saves a subscriber to the Firestore hype_list
 * Writes both to a central document named 'hype_list' and to the 'hype_list' collection.
 */
export async function saveToHypeList({ name, email, uid = null }) {
  if (!email || !email.trim()) {
    throw new Error("Email is required");
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanName = (name || "").trim() || "Anonymous";
  const now = new Date().toISOString();

  // 1. Save or update inside document 'hype_list' in collection 'campaigns' / 'hype_list'
  try {
    const listDocRef = doc(db, "hype_list", "subscribers");
    await setDoc(
      listDocRef,
      {
        campaign: "Winter Special 2026",
        updatedAt: serverTimestamp(),
        subscribers: arrayUnion({
          name: cleanName,
          email: cleanEmail,
          uid: uid || null,
          joinedAt: now,
        }),
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Could not write to hype_list doc:", err);
  }

  // 2. Also add as an individual document in 'hype_list' collection
  try {
    const collectionRef = collection(db, "hype_list");
    await addDoc(collectionRef, {
      name: cleanName,
      email: cleanEmail,
      uid: uid || null,
      campaign: "Winter Special 2026",
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn("Could not add to hype_list collection:", err);
  }

  return { success: true };
}
