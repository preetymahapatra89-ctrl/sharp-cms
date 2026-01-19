'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="text-2xl font-bold text-blue-800"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
      >
        ☰
      </button>

      {/* Dropdown */}
      {open && (
        <nav
          id="mobile-navigation"
          className="absolute right-4 top-20 bg-yellow-300 rounded-lg shadow-lg p-4 z-50"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-4">
            {['/', '/about', '/services', '/blog', '/contact'].map((path, i) => (
              <li key={path}>
                <Link
                  href={path}
                  onClick={() => setOpen(false)}
                  className="font-semibold text-blue-800"
                  aria-label={`Go to ${['Home', 'About', 'Services', 'Blog', 'Contact'][i]} page`}
                >
                  {['Home', 'About', 'Services', 'Blog', 'Contact'][i]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
