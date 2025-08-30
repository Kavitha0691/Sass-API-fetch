"use client";

import React, { useState, useEffect } from "react";
import "./BookSearch.scss";
import { BookDocProps } from "@/data/types";


const randomTopics = ["love", "history", "science", "art", "music", "adventure", "fantasy"];

const searchBooks = async (query: string): Promise<BookDocProps[]> => {
  if (!query) return [];
  const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.docs.slice(0, 24);
};

const BookSearch: React.FC = () => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<BookDocProps[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRandomBooks = async () => {
      try {
        const topic = randomTopics[Math.floor(Math.random() * randomTopics.length)];
        const results = await searchBooks(topic);
        setBooks(results);
      } catch {
        setError("Failed to load random books");
      }
    };
    fetchRandomBooks();
  }, []);

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!query.trim()) return;

    try {
      const results = await searchBooks(query.trim());
      setBooks(results);
      setError(results.length === 0 ? "No books found" : "");
    } catch {
      setError("Something went wrong");
    }
  };

  return (
    <section className="book-search">
      <div className="book-search__container">
        <form onSubmit={handleSearch} className="book-search__container--form">
          <input
          id="book-search"
            name="search"
            type="text"
            placeholder="Search books..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>
      {error && <p className="book-search__error">{error}</p>}

      <ul className="book-search__list">
        {books.map((book) => (
          <li key={book.key} className="book-search__item">
            <h3 className="book-search__title">{book.title}</h3>
            {book.cover_i ? (
              <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={book.title} />
            ) : (
              <div className="no-cover">No Cover</div>
            )}
            {book.author_name && <p className="book-search__author">By : {book.author_name.join(", ")}</p>}
            {book.first_publish_year && <p className="book-search__year">First published: {book.first_publish_year}</p>}
          </li>

        ))}
      </ul>
    </section>
  );
};

export default BookSearch;