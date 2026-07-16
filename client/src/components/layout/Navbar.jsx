import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";

import Logo from "../common/Logo";
import Button from "../ui/Button";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/home"
              className="transition-colors hover:text-[#C8743B]"
            >
              Home
            </Link>

            <a
              href="#"
              className="transition-colors hover:text-[#C8743B]"
            >
              Explore
            </a>

            <a
              href="#"
              className="transition-colors hover:text-[#C8743B]"
            >
              Venues
            </a>

            <a
              href="#"
              className="transition-colors hover:text-[#C8743B]"
            >
              Vendors
            </a>

            <a
              href="#"
              className="transition-colors hover:text-[#C8743B]"
            >
              Community
            </a>
          </nav>

          {/* Right Side */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <span className="font-medium text-gray-700">
                  👤 {user.fullName}
                </span>

                <Button onClick={() => navigate("/create-post")}>
                  + Create Post
                </Button>

                <Button
                  variant="secondary"
                  onClick={logout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>

                <Button onClick={() => navigate("/register")}>
                  Join Free
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu */}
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