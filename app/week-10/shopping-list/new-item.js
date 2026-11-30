"use client";

import { useState } from "react";

export default function NewItem({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("produce");
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const increment = () => {
    if (quantity < 20) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prevent blank items and repeated submissions.
    if (!name.trim() || isSaving) return;

    // Firestore will generate the item ID.
    const item = {
      name: name.trim(),
      quantity,
      category,
    };

    setIsSaving(true);
    setErrorMessage("");

    try {
      // Wait for the item to be saved to Firestore.
      await onAddItem(item);

      // Reset the form after a successful save.
      setName("");
      setQuantity(1);
      setCategory("produce");
    } catch (error) {
      console.error("Error adding item:", error);
      setErrorMessage("Unable to save item. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 m-4 text-center">
      <div className="m-4 text-blue-900">
        <label>Item Name:</label>

        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          disabled={isSaving}
          className="p-2 m-2 bg-white text-black border border-gray-400 rounded"
        />
      </div>

      <div className="m-4 text-blue-900">
        <p>Quantity: {quantity}</p>

        <div className="flex justify-center gap-2 mt-2">
          <button
            type="button"
            onClick={decrement}
            disabled={quantity === 1 || isSaving}
            className={`text-white font-bold py-2 px-4 rounded ${
              quantity === 1 || isSaving
                ? "bg-gray-400"
                : "bg-blue-500 hover:bg-blue-700"
            }`}
          >
            -
          </button>

          <button
            type="button"
            onClick={increment}
            disabled={quantity === 20 || isSaving}
            className={`text-white font-bold py-2 px-4 rounded ${
              quantity === 20 || isSaving
                ? "bg-gray-400"
                : "bg-blue-500 hover:bg-blue-700"
            }`}
          >
            +
          </button>
        </div>
      </div>

      <div className="m-4 text-blue-900">
        <label>Category:</label>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          disabled={isSaving}
          className="p-2 m-2 bg-white text-black border border-gray-400 rounded"
        >
          <option className="bg-white text-black" value="produce">
            Produce
          </option>

          <option className="bg-white text-black" value="dairy">
            Dairy
          </option>

          <option className="bg-white text-black" value="bakery">
            Bakery
          </option>

          <option className="bg-white text-black" value="meat">
            Meat
          </option>

          <option className="bg-white text-black" value="frozen foods">
            Frozen Foods
          </option>

          <option className="bg-white text-black" value="canned goods">
            Canned Goods
          </option>

          <option className="bg-white text-black" value="dry goods">
            Dry Goods
          </option>

          <option className="bg-white text-black" value="beverages">
            Beverages
          </option>

          <option className="bg-white text-black" value="snacks">
            Snacks
          </option>

          <option className="bg-white text-black" value="household">
            Household
          </option>

          <option className="bg-white text-black" value="other">
            Other
          </option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSaving ? "Adding Item..." : "Add Item"}
      </button>

      {errorMessage && (
        <p className="text-red-600 mt-3">
          {errorMessage}
        </p>
      )}
    </form>
  );
}