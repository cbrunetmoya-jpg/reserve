'use client';

import Link from 'next/link';
import { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">R</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline">ReServe</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/nosotros" className="text-gray-700 hover:text-primary-500 transition">
            Nosotros
          </Link>
          <Link href="/como-funciona" className="text-gray-700 hover:text-primary-500 transition">
            Cómo funciona
          </Link>
          <Link href="/impacto" className="text-gray-700 hover:text-primary-500 transition">
            Impacto
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="btn-secondary text-sm">
            Soy comercio
          </button>
          <button className="btn-primary text-sm">
            Descargar app
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4">
          <div className="max-w-7xl mx-auto px-4 flex flex-col gap-4">
            <Link href="/nosotros" className="text-gray-700 hover:text-primary-500 transition">
              Nosotros
            </Link>
            <Link href="/como-funciona" className="text-gray-700 hover:text-primary-500 transition">
              Cómo funciona
            </Link>
            <Link href="/impacto" className="text-gray-700 hover:text-primary-500 transition">
              Impacto
            </Link>
            <button className="btn-primary w-full">
              Descargar app
            </button>
            <button className="btn-secondary w-full">
              Soy comercio
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
