// ============================================================
// CONFIRM DIALOG
// The white box at the bottom of the Progress screen asking the
// player to confirm, e.g. "RESTART AT THE EAST SEA?"
// ============================================================

import "./ConfirmDialog.css";

export default function ConfirmDialog({ title, note, onCancel, onConfirm }) {
  return (
    <div className="confirm-dialog fade-in" role="dialog" aria-label={title}>
      <p className="confirm-title">{title}</p>
      {note && <p className="confirm-note">{note}</p>}
      <div className="confirm-actions">
        <button className="confirm-cancel" onClick={onCancel}>
          CANCEL
        </button>
        <button className="confirm-yes" onClick={onConfirm}>
          YES
        </button>
      </div>
    </div>
  );
}
