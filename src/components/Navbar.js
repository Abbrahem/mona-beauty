import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.js';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-beauty-pink shadow-lg' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/logo.jpg" 
              alt="MONA Logo" 
              className="w-12 h-12 rounded-full object-cover"
            />
          </Link>

          {/* Brand Name */}
          <Link to="/" className={`text-2xl font-playfair font-bold ${
            scrolled ? 'text-white' : 'text-beauty-pink'
          }`}>
            MONA
          </Link>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            {/* Menu Icon */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className={`${scrolled ? 'text-white' : 'text-beauty-dark'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Cart Icon */}
            <Link to="/cart" className="relative">
              <svg className={`w-6 h-6 ${scrolled ? 'text-white' : 'text-beauty-dark'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-beauty-gold text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className={`${scrolled ? 'bg-beauty-pink' : 'bg-white'} shadow-lg`}>
          <div className="max-w-7xl mx-auto px-4 py-4">
            <Link to="/" className={`block py-2 ${scrolled ? 'text-white' : 'text-beauty-dark'} hover:text-beauty-gold`}>
              Home
            </Link>
            <Link to="/products" className={`block py-2 ${scrolled ? 'text-white' : 'text-beauty-dark'} hover:text-beauty-gold`}>
              All Products
            </Link>
            <Link to="/cart" className={`block py-2 ${scrolled ? 'text-white' : 'text-beauty-dark'} hover:text-beauty-gold`}>
              Cart
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
