import React from "react";

function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = `${import.meta.env.BASE_URL}covers/fallback.svg`;
}

export function BookCard({ book }) {
  return (
    <article className="book-card" data-testid="book-card">
      <div className="book-card-cover">
        <img
          src={book.cover}
          alt={`Обложка книги «${book.title}»`}
          loading="eager"
          onError={handleImageError}
        />
      </div>

      <h2 className="book-card-title">{book.title}</h2>
      <p className="book-card-author">{book.author}</p>
      <p
        className="book-card-rating"
        aria-label={`Рейтинг ${book.rating.toFixed(1)} из 5`}
      >
        <span aria-hidden="true">★</span> {book.rating.toFixed(1)} / 5
      </p>
      <p className="book-card-description">{book.description}</p>
      <p className="book-card-price">
        {new Intl.NumberFormat("ru-RU").format(book.price)} ₽
      </p>
    </article>
  );
}
