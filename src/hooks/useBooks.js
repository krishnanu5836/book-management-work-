import { useState, useEffect, useCallback } from 'react';
import { bookService } from '../services/api';
import toast from 'react-hot-toast';

export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await bookService.getAll();
      setBooks(data);
    } catch (err) {
      setError('Failed to fetch books. Please try again.');
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const addBook = async (bookData) => {
    try {
      const { data } = await bookService.create(bookData);
      setBooks((prev) => [data, ...prev]);
      toast.success('Book added successfully!');
      return true;
    } catch {
      toast.error('Failed to add book');
      return false;
    }
  };

  const updateBook = async (id, bookData) => {
    try {
      const { data } = await bookService.update(id, bookData);
      setBooks((prev) => prev.map((b) => (b.id === id ? data : b)));
      toast.success('Book updated successfully!');
      return true;
    } catch {
      toast.error('Failed to update book');
      return false;
    }
  };

  const deleteBook = async (id) => {
    try {
      await bookService.delete(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
      toast.success('Book deleted');
      return true;
    } catch {
      toast.error('Failed to delete book');
      return false;
    }
  };

  return { books, loading, error, fetchBooks, addBook, updateBook, deleteBook };
};
