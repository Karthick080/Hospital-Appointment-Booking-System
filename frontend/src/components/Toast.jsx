import { useEffect } from 'react';

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={removeToast} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }) {
  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), toast.duration || 3500);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const colors = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-sky-500',
    warning: 'bg-amber-500',
  };
  const bgClass = colors[toast.type] || 'bg-gray-700';

  return (
    <div className={`${bgClass} text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in min-w-[280px] max-w-sm`}>
      <span className="flex-1 text-sm font-medium">{toast.message}</span>
      <button onClick={() => onRemove(toast.id)} className="text-white/80 hover:text-white text-lg leading-none">×</button>
    </div>
  );
}
