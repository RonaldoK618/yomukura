"use client";

import { useState, useEffect } from "react";
import { fetchBooks, addBook } from "../_services/yomukura-services";
import { useRouter } from "next/navigation";

export default function BooksList() {
  const [booksMap, setBooksMap] = useState(new Map());
  const [nextPage, setNextPage] = useState("https://gutendex.com/books");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function fetchAndSyncBooks(url) {
    setLoading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      const dbBooks = await fetchBooks();
      const existingIds = new Set(dbBooks.map((b) => b.id));

      for (const book of data.results) {
        if (!existingIds.has(book.id)) {
          await addBook(
            book.id,
            book.title,
            book.formats["image/jpeg"],
            book.authors.map((a) => a.name).join(", ") || "Unknown",
            book.summaries || [],
            book.subjects || [],
            false,
          );
        }
      }

      const updatedBooks = await fetchBooks();
      setBooksMap(new Map(updatedBooks.map((b) => [b.id, b])));

      setNextPage(data.next);
    } catch (err) {
      console.error("Failed to fetch books:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (nextPage) {
      fetchAndSyncBooks(nextPage);
    }
  }, []);

  const books = Array.from(booksMap.values());

  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book) => (
          <li
            key={book.id}
            className="border border-black p-3 bg-neutral-600 rounded h-48"
            onClick={() => router.push('/home/bookPage/' + book.id)}
          >
            <h3 className="font-bold text-gray-200">
              {book.title}, ID: {book.id}
            </h3>
            <p className="text-sm text-gray-300">by {book.author}</p>
          </li>
        ))}
      </ul>
      {nextPage && (
        <div className="mt-4 justify-center flex">
          <button
            onClick={() => fetchAndSyncBooks(nextPage)}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}