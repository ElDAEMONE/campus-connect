import { CheckCircle2, CircleAlert, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;
  const Icon = toast.tone === 'error' ? CircleAlert : CheckCircle2;
  return (
    <div className={`toast toast--${toast.tone || 'success'}`} role="status">
      <Icon size={20} />
      <div>
        <strong>{toast.title}</strong>
        {toast.message && <p>{toast.message}</p>}
      </div>
      <button type="button" aria-label="Dismiss notification" onClick={onClose}>
        <X size={17} />
      </button>
    </div>
  );
}
