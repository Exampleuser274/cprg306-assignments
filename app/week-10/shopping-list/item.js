"use client";

import { useState } from "react";

export default function Item({
  name,
  quantity,
  category,
  onSelect,
  onDelete,
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Delete the item and handle any database errors.
  const handleDelete = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    setErrorMessage("");

    try {
      await onDelete();
    } catch (error) {
      console.error("Error deleting item:", error);
      setErrorMessage("Unable to delete item. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <li className="p-4 mb-3 bg-gray-200 hover:bg-blue-100 rounded-lg">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onSelect}
          className="flex-1 text-left cursor-pointer"
        >
          <span className="block text-xl font-bold text-black">
            {name}
          </span>

          <span className="block text-gray-700">
            Buy {quantity} in {category}
          </span>
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          aria-label={`Delete ${name}`}
          className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>

      {errorMessage && (
        <p className="text-red-600 mt-2">
          {errorMessage}
        </p>
      )}
    </li>
  );
}