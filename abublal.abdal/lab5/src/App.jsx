import React, { useState } from 'react';
import { books } from './data.js';
import { BookCard } from './components/BookCard.jsx';
import { Pagination } from './components/Pagination.jsx';

const BOOKS_PER_PAGE = 3;
const MAX_PAGES = 20;

export function App() {
  const [currentPage, setCurrentPage] = useState(1);

  // Количество страниц не превышает установленный максимум — 20.
  const totalPages = Math.max(
    1,
    Math.min(MAX_PAGES, Math.ceil(books.length / BOOKS_PER_PAGE))
  );

  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
  const visibleBooks = books.slice(
    startIndex,
    startIndex + BOOKS_PER_PAGE
  );

  function handlePageChange(page) {
    if (Number.isInteger(page) && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  }

  return (
    <main className="book-store" data-testid="app">
      <header className="book-store-header">
        <h1 className="book-store-title">Книжный магазин</h1>
        <p className="book-store-subtitle">
          Выберите книгу для следующего чтения
        </p>
      </header>

      <section
        className="book-list"
        data-testid="book-list"
        aria-label="Список книг"
      >
        {visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </section>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onChange={handlePageChange}
      />
    </main>
  );
}
