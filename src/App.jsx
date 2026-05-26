import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Plus, BookMarked, RefreshCw } from 'lucide-react';
import { useBooks } from './hooks/useBooks';
import { useFilters } from './hooks/useFilters';
import BookCard from './components/BookCard';
import BookForm from './components/BookForm';
import ConfirmDialog from './components/ConfirmDialog';
import Toolbar from './components/Toolbar';
import { Loader, EmptyState, ErrorState } from './components/States';
import './App.css';

export default function App() {
  const { books, loading, error, fetchBooks, addBook, updateBook, deleteBook } = useBooks();
  const { search, setSearch, genre, setGenre, sortBy, setSortBy, filtered } = useFilters(books);

  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleEdit = (book) => { setEditTarget(book); setFormOpen(true); };
  const handleAdd = () => { setEditTarget(null); setFormOpen(true); };
  const handleCloseForm = () => { setFormOpen(false); setEditTarget(null); };

  const handleSubmit = async (data) => {
    if (editTarget) return updateBook(editTarget.id, data);
    return addBook(data);
  };

  const handleDeleteConfirm = async () => {
    setDeleting(true);
    await deleteBook(deleteTarget.id);
    setDeleting(false);
    setDeleteTarget(null);
  };

  const clearFilters = () => { setSearch(''); setGenre('All'); };

  return (
    <div className="app">
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <BookMarked size={28} className="brand-icon" />
            <div>
              <h1>BookShelf</h1>
              <span className="header-sub">Your personal library manager</span>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost btn-sm" onClick={fetchBooks} title="Refresh">
              <RefreshCw size={15} />
            </button>
            <button className="btn btn-primary" onClick={handleAdd}>
              <Plus size={16} /> Add Book
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <Toolbar
          search={search} setSearch={setSearch}
          genre={genre} setGenre={setGenre}
          sortBy={sortBy} setSortBy={setSortBy}
          total={books.length} filtered={filtered.length}
        />

        {loading && <Loader />}
        {!loading && error && <ErrorState message={error} onRetry={fetchBooks} />}
        {!loading && !error && filtered.length === 0 && (
          <EmptyState search={search} genre={genre} onClear={clearFilters} />
        )}
        {!loading && !error && filtered.length > 0 && (
          <div className="books-grid">
            {filtered.map((book) => (
              <BookCard key={book.id} book={book} onEdit={handleEdit} onDelete={setDeleteTarget} />
            ))}
          </div>
        )}
      </main>

      <BookForm
        open={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        initialData={editTarget}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        book={deleteTarget}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
