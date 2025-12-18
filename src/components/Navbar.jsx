import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-lg font-semibold text-primary">UI Library</div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6">
          <a href="#" className="text-gray-700 hover:text-primary">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-primary">
            Components
          </a>
          <a href="#" className="text-gray-700 hover:text-primary">
            Docs
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-700 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t cursor-pointer">
          <nav className="flex flex-col px-4 py-2 gap-2">
            <a href="#" className="py-1 text-gray-700 hover:text-primary">
              Home
            </a>
            <a href="#" className="py-1 text-gray-700 hover:text-primary">
              Components
            </a>
            <a href="#" className="py-1 text-gray-700 hover:text-primary">
              Docs
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
