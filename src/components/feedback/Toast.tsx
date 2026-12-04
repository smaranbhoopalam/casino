import { CheckCircle2, Info, X } from "lucide-react";

export interface ToastMessage {
  title: string;
  description?: string;
  kind?: "success" | "info";
}

export function Toast({ message, onClose }: { message: ToastMessage | null; onClose: () => void }) {
  if (!message) return null;
  const Icon = message.kind === "success" ? CheckCircle2 : Info;
  return (
    <div className="toast" role="status" aria-live="polite">
      <Icon size={19} className="toast-icon" />
      <div><strong>{message.title}</strong>{message.description && <p>{message.description}</p>}</div>
      <button className="toast-close" onClick={onClose} aria-label="Dismiss notification"><X size={16} /></button>
    </div>
  );
}
