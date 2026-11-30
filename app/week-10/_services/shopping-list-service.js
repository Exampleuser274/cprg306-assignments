import { db } from "../_utils/firebase";
import {
  collection,
  getDocs,
  addDoc,
  query,
  doc,
  deleteDoc,
} from "firebase/firestore";

// Retrieve all shopping list items for a specific user.
export async function getItems(userId) {
  const items = [];

  const itemsCollection = collection(db, "users", userId, "items");
  const itemsQuery = query(itemsCollection);
  const querySnapshot = await getDocs(itemsQuery);

  querySnapshot.forEach((doc) => {
    items.push({
      ...doc.data(),
      id: doc.id,
    });
  });

  return items;
}

// Add a new shopping list item for a specific user.
export async function addItem(userId, item) {
  const itemsCollection = collection(db, "users", userId, "items");

  const docRef = await addDoc(itemsCollection, {
    name: item.name,
    quantity: item.quantity,
    category: item.category,
  });

  return docRef.id;
}

// Delete a shopping list item for a specific user.
export async function deleteItem(userId, itemId) {
  const itemRef = doc(db, "users", userId, "items", itemId);

  await deleteDoc(itemRef);
}