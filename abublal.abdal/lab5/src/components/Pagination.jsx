import React from 'react';

export function Pagination({ currentPage, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  function goPrevious() {
    if (currentPage > 1) {
      onChange(currentPage - 1);
    }
  }

  function goNext() {
    if (currentPage < totalPages) {
      onChange(currentPage + 1);
    }
  }

  return (
    <nav className="pagination" aria-label="Пагинация">
      <button
        type="button"
        className="pagination-button pagination-navigation"
        data-testid="pagination-prev"
        disabled={currentPage <= 1}
        onClick={goPrevious}
      >
        ← Назад
      </button>

      <span className="pagination-indicator" data-testid="page-indicator">
        {currentPage} / {totalPages}
      </span>

      <div className="pagination-pages" aria-label="Номера страниц">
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
            aria-label={`Страница ${page}`}
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="pagination-button pagination-navigation"
        data-testid="pagination-next"
        disabled={currentPage >= totalPages}
        onClick={goNext}
      >
        Вперёд →
      </button>
    </nav>
  );
}