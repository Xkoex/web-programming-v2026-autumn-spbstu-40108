const assetBase = import.meta.env.BASE_URL;

export const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    rating: 4.5,
    description:
      "A classic novel about wealth, love, ambition and the American Dream.",
    price: 650,
    cover: `${assetBase}covers/book-1.svg`,
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    rating: 4.8,
    description:
      "A powerful story about justice, morality and childhood in the American South.",
    price: 720,
    cover: `${assetBase}covers/book-2.svg`,
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    rating: 4.7,
    description:
      "A dystopian novel about totalitarianism, surveillance and individual freedom.",
    price: 590,
    cover: `${assetBase}covers/book-3.svg`,
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    rating: 4.6,
    description:
      "A romantic novel exploring relationships, social expectations and personal growth.",
    price: 550,
    cover: `${assetBase}covers/book-4.svg`,
  },
  {
    id: 5,
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    rating: 4.9,
    description:
      "A psychological novel about guilt, morality and the consequences of crime.",
    price: 790,
    cover: `${assetBase}covers/book-5.svg`,
  },
  {
    id: 6,
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    rating: 4.8,
    description:
      "An adventurous fantasy story about Bilbo Baggins and an unexpected journey.",
    price: 850,
    cover: `${assetBase}covers/book-6.svg`,
  },
  {
    id: 7,
    title: "The Alchemist",
    author: "Paulo Coelho",
    rating: 4.4,
    description:
      "A philosophical story about dreams, destiny and discovering one's purpose.",
    price: 490,
    cover: `${assetBase}covers/book-7.svg`,
  },
  {
    id: 8,
    title: "Fantastic Mr Fox",
    author: "Roald Dahl",
    rating: 4.5,
    description:
      "A charming adventure about a clever fox who outsmarts three farmers.",
    price: 430,
    cover: `${assetBase}covers/book-8.svg`,
  },
  {
    id: 9,
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    rating: 4.6,
    description:
      "A thrilling mystery involving investigation, secrets and unexpected discoveries.",
    price: 920,
    cover: `${assetBase}covers/book-9.svg`,
  },
];
