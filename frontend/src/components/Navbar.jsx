import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { cartCount } = useCart();
  const { userInfo, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const profileRef = React.useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'Categories', path: '/#categories' },
    { name: 'About', path: '/#about' },
  ];

  const isActiveLink = (linkPath) => {
    if (linkPath === '/') {
      return location.pathname === '/' && location.hash === '';
    }
    if (linkPath.startsWith('/#')) {
      return location.pathname === '/' && location.hash === linkPath.substring(1);
    }
    return location.pathname.startsWith(linkPath);
  };

  return (
    <nav className="fixed w-full z-50 glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              Aura.
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActiveLink(link.path) ? 'text-primary' : 'text-text-main'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4 border-l border-[var(--color-border)] pl-4">
              <button className="text-text-main hover:text-primary transition-colors">
                <Search size={20} />
              </button>
              
              <Link to="/cart" className="relative text-text-main hover:text-primary transition-colors mr-2">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {userInfo ? (
                <div className="relative" ref={profileRef}>
                  <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-full py-1.5 px-3 text-sm font-medium text-text-main hover:border-primary transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <User size={14} />
                    </div>
                    <span>{userInfo.name.split(' ')[0]}</span>
                  </button>
                  
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 glass-dark rounded-2xl shadow-2xl border border-[var(--color-border)] py-2 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                      {userInfo.isAdmin && (
                        <Link 
                          to="/admin" 
                          onClick={() => setIsProfileOpen(false)}
                          className="flex items-center space-x-2 px-4 py-2.5 text-sm text-text-main hover:bg-primary/10 transition-colors"
                        >
                          <LayoutDashboard size={16} className="text-primary" />
                          <span>Admin Panel</span>
                        </Link>
                      )}
                      <button 
                        onClick={() => { logout(); setIsProfileOpen(false); }}
                        className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut size={16} />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  to="/login" 
                  onClick={() => console.log('Sign In Clicked')}
                  className="relative z-50 bg-primary hover:bg-primary-hover text-white text-sm font-bold py-2 px-6 rounded-full transition-all shadow-lg shadow-primary/20"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative text-text-main hover:text-primary transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={toggleMenu}
              className="text-text-main hover:text-primary focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-dark absolute top-16 left-0 w-full animate-in slide-in-from-top-2 duration-200 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActiveLink(link.path) 
                    ? 'text-primary bg-primary/5' 
                    : 'text-text-main hover:text-primary hover:bg-[var(--color-background)]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="pt-4 border-t border-[var(--color-border)] mt-4">
              {userInfo ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 text-sm font-bold text-primary flex items-center gap-2">
                    <User size={16} /> {userInfo.name}
                  </div>
                  {userInfo.isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:text-primary hover:bg-[var(--color-background)] flex items-center gap-2"
                    >
                      <LayoutDashboard size={18} /> Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => { logout(); setIsOpen(false); }}
                    className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-500/10 flex items-center gap-2"
                  >
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:text-primary hover:bg-[var(--color-background)]"
                  >
                    Sign In
                  </Link>
                </div>
              )}
            </div>
            <div className="pt-4 flex items-center px-3">
              <div className="relative w-full">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="w-full bg-[var(--color-background)] rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm border border-[var(--color-border)]"
                />
                <Search size={16} className="absolute right-3 top-2.5 text-text-muted" />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
