import { Search, SlidersHorizontal } from 'lucide-react';
import { GENRES } from '../hooks/useFilters';

const Toolbar = ({ search, setSearch, genre, setGenre, sortBy, setSortBy, total, filtered }) => (
  <div className="toolbar">
    <div className="search-wrap">
      <Search size={16} className="search-icon" />
      <input
        className="search-input"
        placeholder="Search by title or author…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search && (
        <button className="search-clear" onClick={() => setSearch('')}>✕</button>
      )}
    </div>

    <div className="toolbar-right">
      <div className="filter-group">
        <SlidersHorizontal size={14} />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title">Title A–Z</option>
          <option value="author">Author A–Z</option>
          <option value="year-desc">Year ↓</option>
          <option value="year-asc">Year ↑</option>
        </select>
      </div>

      <span className="result-count">
        {filtered} {filtered === 1 ? 'book' : 'books'}
        {total !== filtered && <span className="muted"> of {total}</span>}
      </span>
    </div>
  </div>
);

export default Toolbar;
