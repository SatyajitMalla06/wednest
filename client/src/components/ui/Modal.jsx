import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  title,
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-lg rounded-card bg-white shadow-2xl">

        <div className="flex items-center justify-between border-b p-5">

          <h2 className="text-xl font-bold">
            {title}
          </h2>

          <button onClick={onClose}>
            <X size={22} />
          </button>

        </div>

        <div className="p-6">
          {children}
        </div>

      </div>

    </div>
  );
}