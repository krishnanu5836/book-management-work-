import { AlertTriangle } from 'lucide-react';

const ConfirmDialog = ({ open, book, onConfirm, onCancel, loading }) => {
  if (!open || !book) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal confirm-modal">
        <div className="confirm-icon">
          <AlertTriangle size={32} />
        </div>
        <h2>Delete Book?</h2>
        <p>
          Are you sure you want to delete <strong>"{book.title}"</strong>? This action cannot be undone.
        </p>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
