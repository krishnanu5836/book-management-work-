import { Pencil, Trash2, BookOpen, User, Calendar, Tag } from 'lucide-react';

const GENRE_COLORS = {
  Fiction: '#f59e0b',
  'Non-Fiction': '#10b981',
  'Science Fiction': '#6366f1',
  Fantasy: '#8b5cf6',
  Mystery: '#ef4444',
  Thriller: '#f97316',
  Romance: '#ec4899',
  Horror: '#1f2937',
  Biography: '#0ea5e9',
  History: '#84cc16',
  Science: '#06b6d4',
  'Self-Help': '#14b8a6',
  Other: '#6b7280',
};

const BookCard = ({ book, onEdit, onDelete }) => {
  const genreColor = GENRE_COLORS[book.genre] || '#6b7280';

  return (
    <div className="book-card">
      <div className="book-card-accent" style={{ background: genreColor }} />
      <div className="book-card-body">
        <div className="book-card-header">
          <span className="book-genre-badge" style={{ background: genreColor + '22', color: genreColor, border: `1px solid ${genreColor}44` }}>
            <Tag size={10} />
            {book.genre || 'Unknown'}
          </span>
          <div className="book-card-actions">
            <button className="btn-icon edit" onClick={() => onEdit(book)} title="Edit">
              <Pencil size={14} />
            </button>
            <button className="btn-icon delete" onClick={() => onDelete(book)} title="Delete">
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="book-title-wrap">
          <BookOpen size={15} className="book-title-icon" />
          <h3 className="book-title">{book.title}</h3>
        </div>

        <div className="book-meta">
          <span className="book-meta-item">
            <User size={12} />
            {book.author}
          </span>
          {book.year && (
            <span className="book-meta-item">
              <Calendar size={12} />
              {book.year}
            </span>
          )}
        </div>

        {book.description && (
          <p className="book-description">{book.description}</p>
        )}
      </div>
    </div>
  );
};

export default BookCard;
