import { useState } from "react";
import { Menu } from "lucide-react";

import Logo from "../common/Logo";
import Button from "../ui/Button";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between">

          <Logo />

          <nav className="hidden items-center gap-8 md:flex">
            <a href="/" className="hover:text-[#C8743B] transition-colors">
              Home
            </a>

            <a href="#" className="hover:text-[#C8743B] transition-colors">
              Explore
            </a>

            <a href="#" className="hover:text-[#C8743B] transition-colors">
              Venues
            </a>

            <a href="#" className="hover:text-[#C8743B] transition-colors">
              Vendors
            </a>

            <a href="#" className="hover:text-[#C8743B] transition-colors">
              Community
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button variant="secondary">
              Login
            </Button>

            <Button>
              Join Free
            </Button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={30} />
          </button>

        </div>
      </Container>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}