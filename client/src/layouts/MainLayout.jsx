import Navbar from "../components/layout/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-amber-50">

      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-8">
        {children}
      </main>

    </div>
  );
}