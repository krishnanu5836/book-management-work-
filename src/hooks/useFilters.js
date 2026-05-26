import { useState, useMemo } from 'react';

export const GENRES = [
  'All',
  'Fiction',
  'Non-Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Thriller',
  'Romance',
  'Horror',
  'Biography',
  'History',
  'Science',
  'Self-Help',
  'Other',
];

export const useFilters = (books) => {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let result = [...books];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title?.toLowerCase().includes(q) ||
          b.author?.toLowerCase().includes(q)
      );
    }

    if (genre !== 'All') {
      result = result.filter((b) => b.genre === genre);
    }

    result.sort((a, b) => {
      if (sortBy === 'newest') return Number(b.id) - Number(a.id);
      if (sortBy === 'oldest') return Number(a.id) - Number(b.id);
      if (sortBy === 'title') return a.title?.localeCompare(b.title);
      if (sortBy === 'author') return a.author?.localeCompare(b.author);
      if (sortBy === 'year-desc') return (b.year || 0) - (a.year || 0);
      if (sortBy === 'year-asc') return (a.year || 0) - (b.year || 0);
      return 0;
    });

    return result;
  }, [books, search, genre, sortBy]);

  return { search, setSearch, genre, setGenre, sortBy, setSortBy, filtered };
};
