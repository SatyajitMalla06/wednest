import { X } from "lucide-react";
import Button from "../ui/Button";

export default function MobileMenu({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="absolute left-0 top-full w-full border-t border-gray-200 bg-white shadow-xl md:hidden">
      <div className="flex flex-col gap-4 p-6">

        <a href="/" className="hover:text-[#C8743B]">
          Home
        </a>

        <a href="#" className="hover:text-[#C8743B]">
          Explore
        </a>

        <a href="#" className="hover:text-[#C8743B]">
          Venues
        </a>

        <a href="#" className="hover:text-[#C8743B]">
          Vendors
        </a>

        <a href="#" className="hover:text-[#C8743B]">
          Community
        </a>

        <Button variant="secondary">
          Login
        </Button>

        <Button>
          Join Free
        </Button>

        <button
          onClick={onClose}
          className="mt-2 flex items-center gap-2 text-gray-500"
        >
          <X size={18} />
          Close
        </button>

      </div>
    </div>
  );
}