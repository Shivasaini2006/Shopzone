import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { getTotalItems } = useCart();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <Link to="/" className="flex flex-shrink-0 items-center gap-3">
              <img src="/logo.jpg" alt="ShopZone Logo" className="h-10 w-auto rounded" />
              <div className="text-3xl font-bold text-yellow-400 hover:text-yellow-300 transition">
                ShopZone
              </div>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-grow max-w-2xl">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 text-gray-900 rounded-l-lg focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded-r-lg font-semibold text-gray-900 transition"
                >
                  🔍
                </button>
              </div>
            </form>

            {/* Right Menu */}
            <div className="flex items-center gap-6 ml-4">
              {/* Account */}
              <div className="text-sm">
                <div className="text-gray-300 text-xs">Hello,</div>
                {isAuthenticated ? (
                  <button
                    onClick={logout}
                    className="font-semibold hover:text-yellow-400 transition"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="font-semibold hover:text-yellow-400 transition"
                  >
                    Sign In
                  </Link>
                )}
              </div>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative flex items-center gap-1 hover:text-yellow-400 transition group"
              >
                <div className="text-2xl">🛒</div>
                <div>
                  <div className="text-xs text-gray-300">Cart</div>
                  <div className="font-bold text-sm">
                    {getTotalItems()}
                  </div>
                </div>
                {getTotalItems() > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {getTotalItems()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Secondary Navbar */}
      <nav className="bg-gray-800 text-white text-sm py-2 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 flex gap-6">
          <Link to="/" className="hover:text-yellow-400 transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-yellow-400 transition">
            Shop
          </Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">
            Contact
          </Link>
        </div>
      </nav>
    </>
  );
}
