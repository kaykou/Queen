import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { auth, signOut } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const location = useLocation();
  const navigate = useNavigate();
  const { items } = useCart();
  const { user } = useAuth();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const navClass = isHome && !isScrolled
    ? 'bg-transparent text-white'
    : 'bg-white/80 backdrop-blur-md text-queen-black shadow-sm';

  const logoClass = isHome && !isScrolled ? 'text-white' : 'text-queen-black';
  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${navClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Links - Desktop */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-sm font-medium hover:opacity-70 transition-opacity">Accueil</Link>
              <Link to="/shop" className="text-sm font-medium hover:opacity-70 transition-opacity">Boutique</Link>
              <Link to="/nouveautes" className="text-sm font-medium hover:opacity-70 transition-opacity">Nouveautés</Link>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center absolute left-1/2 -translate-x-1/2">
              <Link to="/" className={`font-serif text-3xl font-semibold tracking-widest uppercase ${logoClass}`}>
                Queen
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-2 md:space-x-4">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center">
                  <input 
                    type="text" 
                    placeholder="Rechercher..." 
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-32 md:w-48 bg-transparent border-b border-current outline-none text-sm px-2 py-1 placeholder:text-current placeholder:opacity-50"
                  />
                  <button type="button" onClick={() => setSearchOpen(false)} className="p-2"><X className="w-4 h-4" /></button>
                </form>
              ) : (
                <button onClick={() => setSearchOpen(true)} className="p-2 hover:opacity-70 transition-opacity">
                  <Search className="w-5 h-5" />
                </button>
              )}
              
              {user ? (
                <button onClick={handleLogout} className="p-2 hover:opacity-70 transition-opacity" title="Déconnexion">
                  <LogOut className="w-5 h-5" />
                </button>
              ) : (
                <Link to="/auth" className="p-2 hover:opacity-70 transition-opacity">
                  <User className="w-5 h-5" />
                </Link>
              )}
              
              <Link to="/cart" className="p-2 hover:opacity-70 transition-opacity relative">
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute top-1 right-1 bg-pink-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 w-full bg-white text-queen-black z-40 md:hidden border-t border-gray-100 shadow-lg"
          >
            <div className="flex flex-col px-6 py-6 space-y-4">
              <Link to="/" className="text-lg font-medium">Accueil</Link>
              <Link to="/shop" className="text-lg font-medium">Boutique</Link>
              <Link to="/nouveautes" className="text-lg font-medium">Nouveautés</Link>
              <Link to="/auth" className="text-lg font-medium">Mon Compte</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
