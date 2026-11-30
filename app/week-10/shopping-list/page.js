"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useUserAuth } from "../_utils/auth-context";
import {
  getItems,
  addItem,
  deleteItem,
} from "../_services/shopping-list-service";
import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";

export default function Page() {
  const { user } = useUserAuth();

  // Prevent unauthenticated users from accessing the shopping list.
  if (!user) {
    return (
      <main className="min-h-screen bg-slate-100 p-8 text-center">
        <h1 className="text-2xl font-bold text-blue-900 mb-4">
          Please sign in to view your shopping list.
        </h1>

        <Link href="/week-10" className="text-blue-700 underline">
          Go to Login
        </Link>
      </main>
    );
  }

  return <ShoppingList key={user.uid} user={user} />;
}

function ShoppingList({ user }) {
  const [items, setItems] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Load the authenticated user's shopping list from Firestore.
  useEffect(() => {
    let active = true;

    const loadItems = async () => {
      try {
        const loadedItems = await getItems(user.uid);

        if (active) {
          setItems(loadedItems);
        }
      } catch (error) {
        console.error("Error loading shopping list:", error);

        if (active) {
          setLoadError("Unable to load your shopping list. Please refresh.");
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadItems();

    return () => {
      active = false;
    };
  }, [user.uid]);

  // Save a new item to Firestore and update the shopping list.
  const handleAddItem = async (item) => {
    const id = await addItem(user.uid, item);

    setItems((previousItems) => [
      ...previousItems,
      { ...item, id },
    ]);
  };

  // Delete an item from Firestore and update the shopping list.
  const handleDeleteItem = async (itemId) => {
    await deleteItem(user.uid, itemId);

    setItems((previousItems) =>
      previousItems.filter((item) => item.id !== itemId)
    );
  };

  // Clean the clicked item name before sending it to TheMealDB API.
  const handleItemSelect = (item) => {
    const cleanedName = item.name
      .split(",")[0]
      .replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "")
      .trim()
      .toLowerCase();

    const ingredientNames = {
      eggs: "egg",
      bananas: "banana",
      "chicken breasts": "chicken breast",
    };

    setSelectedItemName(ingredientNames[cleanedName] || cleanedName);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-3 text-blue-900">
          Shopping List
        </h1>

        <p className="text-gray-700 mb-6">
          Click a shopping list item to find meals you can make with it.
        </p>

        {isLoading ? (
          <p className="text-center text-gray-700">
            Loading your shopping list...
          </p>
        ) : loadError ? (
          <p className="text-center text-red-600">
            {loadError}
          </p>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-1/2">
              <NewItem onAddItem={handleAddItem} />

              {items.length === 0 && (
                <p className="text-center text-gray-600 mb-4">
                  Your shopping list is empty. Add your first item!
                </p>
              )}

              <ItemList
                items={items}
                onItemSelect={handleItemSelect}
                onItemDelete={handleDeleteItem}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MealIdeas ingredient={selectedItemName} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}