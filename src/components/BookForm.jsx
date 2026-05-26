import { useState, useEffect } from 'react';
import { X, BookPlus } from 'lucide-react';
import { GENRES } from '../hooks/useFilters';

const EMPTY = { title: '', author: '', genre: 'Fiction', year: '', description: '' };

const BookForm = ({ open, onClose, onSubmit, initialData }) => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(initialData ? { ...EMPTY, ...initialData } : EMPTY);
      setErrors({});
    }
  }, [open, initialData]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.author.trim()) e.author = 'Author is required';
    if (form.year && (isNaN(form.year) || form.year < 1000 || form.year > new Date().getFullYear()))
      e.year = `Enter a valid year (1000–${new Date().getFullYear()})`;
    return e;
  };

  const handle = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setSubmitting(true);
    const payload = { ...form, year: form.year ? Number(form.year) : null };
    const ok = await onSubmit(payload);
    setSubmitting(false);
    if (ok) onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            <BookPlus size={20} />
            <h2>{initialData ? 'Edit Book' : 'Add New Book'}</h2>
          </div>
          <button className="btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <form className="modal-body" onSubmit={submit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Title <span className="req">*</span></label>
              <input name="title" value={form.title} onChange={handle} placeholder="Book title" className={errors.title ? 'error' : ''} />
              {errors.title && <span className="error-msg">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label>Author <span className="req">*</span></label>
              <input name="author" value={form.author} onChange={handle} placeholder="Author name" className={errors.author ? 'error' : ''} />
              {errors.author && <span className="error-msg">{errors.author}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Genre</label>
              <select name="genre" value={form.genre} onChange={handle}>
                {GENRES.filter((g) => g !== 'All').map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Publication Year</label>
              <input name="year" value={form.year} onChange={handle} placeholder="e.g. 2023" type="number" min="1000" max={new Date().getFullYear()} className={errors.year ? 'error' : ''} />
              {errors.year && <span className="error-msg">{errors.year}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handle} placeholder="Short description (optional)" rows={3} />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving…' : initialData ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
