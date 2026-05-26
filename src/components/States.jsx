import { BookOpen, BookX } from 'lucide-react';

export const Loader = () => (
  <div className="state-container">
    <div className="spinner" />
    <p>Loading your library…</p>
  </div>
);

export const EmptyState = ({ search, genre, onClear }) => (
  <div className="state-container">
    {search || genre !== 'All' ? (
      <>
        <BookX size={48} className="state-icon muted" />
        <p>No books match your filters.</p>
        <button className="btn btn-ghost" onClick={onClear}>Clear filters</button>
      </>
    ) : (
      <>
        <BookOpen size={48} className="state-icon muted" />
        <p>Your library is empty. Add your first book!</p>
      </>
    )}
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div className="state-container error">
    <p>{message}</p>
    <button className="btn btn-primary" onClick={onRetry}>Retry</button>
  </div>
);
