import Container from "../ui/Container";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-16 text-white">
      <Container>

        <div className="grid gap-12 md:grid-cols-4">

          <div>
            <Logo />

            <p className="mt-5 text-gray-400">
              India's premium wedding community connecting
              couples, venues and trusted vendors.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Community
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Explore</li>
              <li>Wedding Stories</li>
              <li>Venues</li>
              <li>Vendors</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Company
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              Support
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Help Center</li>
              <li>Terms</li>
              <li>FAQ</li>
              <li>Support</li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
          © {new Date().getFullYear()} WedNest. All rights reserved.
        </div>

      </Container>
    </footer>
  );
}