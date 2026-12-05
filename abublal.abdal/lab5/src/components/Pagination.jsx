import React from 'react';

const MAX_PAGES = 20;

export function Pagination({currentPage, totalPages, onChange}) {
  const pageCount = Math.min(Math.max(totalPages, 1), MAX_PAGES);

  const pages = Array.from({length: pageCount}, (_, index) => index + 1);

  const goPrevious = () => {
    if (currentPage > 1) {
      onChange(currentPage - 1);
    }
  };

  const goNext = () => {
    if (currentPage < pageCount) {
      onChange(currentPage + 1);
    }
  };

  return (
    <nav className="pagination" data-testid="pagination" aria-label="Пагинация">
      <span className="pagination-alias" data-testid="pagination-prev">
        <span data-testid="page-prev">
          <button
            type="button"
            className="pagination-button pagination-navigation"
            data-testid="page-previous"
            aria-label="Предыдущая страница"
            disabled={currentPage === 1}
            onClick={goPrevious}
          >
            ← Назад
          </button>
        </span>
      </span>

      <span
        className="page-indicator"
        data-testid="page-indicator"
        aria-live="polite"
      >
        Страница {currentPage} из {pageCount}
      </span>

      <div className="pagination-pages" aria-label="Номера страниц">
        {pages.map((page) => (
          <span
            className="pagination-alias"
            data-testid="pagination-page"
            key={page}
          >
            <button
              type="button"
              className={
                page === currentPage
                  ? 'pagination-button pagination-button-active'
                  : 'pagination-button'
              }
              data-testid="page-number"
              aria-label={`Страница ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onChange(page)}
            >
              {page}
            </button>
          </span>
        ))}
      </div>

      <span className="pagination-alias" data-testid="pagination-next">
        <button
          type="button"
          className="pagination-button pagination-navigation"
          data-testid="page-next"
          aria-label="Следующая страница"
          disabled={currentPage === pageCount}
          onClick={goNext}
        >
          Вперёд →
        </button>
      </span>
    </nav>
  );
}
