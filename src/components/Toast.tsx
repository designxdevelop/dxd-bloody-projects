import { Icon } from "./Icon";

export interface ToastData {
  id: number;
  message: string;
}

export function Toast({ toast }: { toast: ToastData | null }) {
  return (
    <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
      {toast && (
        <div className="toast" key={toast.id}>
          <span className="toast-mark" aria-hidden="true">
            <Icon name="check" size={14} />
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
