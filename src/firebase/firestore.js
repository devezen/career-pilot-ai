import {
  collection,
  doc,
  getDoc,
  setDoc
} from "firebase/firestore";

import { db } from "./config";

export async function createUserProfile(user) {
  if (!user?.uid) {
    throw new Error("User ID is required");
  }

  const userRef = doc(db, "users", user.uid);

  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    await setDoc(userRef, {
      name: user.displayName || "",
      email: user.email || "",
      createdAt: new Date()
    });
  }

  return userRef;
}

export async function getUserProfile(userId) {
  const userRef = doc(db, "users", userId);

  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  };
}

export async function getCollectionData(collectionName) {
  return collection(db, collectionName);
}