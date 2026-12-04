
import React from 'react';

export function Pagination({
  currentPage,
  totalPages,
  onChange
}) {
  const pages = Array.from(
    { length: Math.min(totalPages, 20) },
    (_, i) => i + 1
  );

  function goPrevious() {
    if (currentPage > 1) {
      onChange(currentPage - 1);
    }
  }

  function goNext() {
    if (currentPage < pages.length) {
      onChange(currentPage + 1);
    }
  }

  return (
    <nav
      className="pagination"
      data-testid="pagination"
      aria-label="Пагинация"
    >
      <button
        type="button"
        className="pagination-button"
        data-testid="pagination-prev"
        disabled={currentPage === 1}
        onClick={goPrevious}
      >
        ← Назад
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          className={
            page === currentPage
              ? 'pagination-button pagination-button-active'
              : 'pagination-button'
          }
          data-testid="pagination-page"
          aria-current={
            page === currentPage ? 'page' : undefined
          }
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        className="pagination-button"
        data-testid="pagination-next"
        disabled={currentPage >= pages.length}
        onClick={goNext}
      >
        Вперёд →
      </button>
    </nav>
  );
}
