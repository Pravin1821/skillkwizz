"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export default function ThankYouModal({
  isOpen,
  onClose,
  title = "Thank you!",
  message = "Your submission has been received successfully.",
}: ThankYouModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-xl bg-white p-6 sm:p-8 text-center shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-4 top-4 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <h2
          id="thank-you-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h2>
        <p className="text-gray-600 mb-6">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto px-8 py-2.5 rounded-md bg-[#00418d] text-white font-medium hover:bg-[#003370] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d] focus-visible:ring-offset-2"
        >
          Close
        </button>
      </div>
    </div>
  );
}
