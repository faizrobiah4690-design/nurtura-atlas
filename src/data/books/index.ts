import type { BookEntry } from '../../types/parenting';
import { SCIENCE_BOOKS_1 } from './science-1';
import { SCIENCE_BOOKS_2 } from './science-2';
import { PRACTICE_BOOKS } from './practice';
import { ISLAMIC_BOOKS } from './islamic';

export const ALL_BOOKS: BookEntry[] = [
  ...SCIENCE_BOOKS_1,
  ...SCIENCE_BOOKS_2,
  ...PRACTICE_BOOKS,
  ...ISLAMIC_BOOKS,
].sort((a, b) => a.number - b.number);

export function getBookById(id: string): BookEntry | undefined {
  return ALL_BOOKS.find((book) => book.id === id);
}

export function getBookByNumber(num: number): BookEntry | undefined {
  return ALL_BOOKS.find((book) => book.number === num);
}
