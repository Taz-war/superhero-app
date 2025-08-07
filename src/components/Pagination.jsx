import React from "react";

export default function Pagination({ page, totalPages, onPageChange }) {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <button
        className="px-6 py-2 rounded-md bg-gray-700 text-white hover:bg-blue-600 transition-all duration-300 ease-in-out disabled:bg-gray-500"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
      >
        Prev
      </button>
      <span className="text-lg text-gray-300">
        {page} / {totalPages}
      </span>
      <button
        className="px-6 py-2 rounded-md bg-gray-700 text-white hover:bg-blue-600 transition-all duration-300 ease-in-out disabled:bg-gray-500"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
}
