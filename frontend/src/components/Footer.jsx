import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-transparent border-t border-[var(--color-border)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-block mb-4">
              Aura.
            </Link>
            <p className="text-text-muted text-sm mb-6 max-w-xs">
              Elevate your lifestyle with our premium collection of curated products. Design meets functionality.
            </p>
            <div className="flex space-x-4 text-text-muted">
              <a href="#" className="hover:text-primary transition-colors"><Globe size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Mail size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Phone size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><MapPin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-text-main tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link to="/products?category=electronics" className="hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=furniture" className="hover:text-primary transition-colors">Furniture</Link></li>
              <li><Link to="/products?category=wearables" className="hover:text-primary transition-colors">Wearables</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-text-main tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-text-main tracking-wider uppercase mb-4">Newsletter</h3>
            <p className="text-sm text-text-muted mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-l-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                required
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-r-md transition-colors text-sm font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-text-muted mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Aura eCommerce. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-text-muted">
            <span className="flex items-center space-x-1">
              <span className="w-8 h-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded block"></span>
              <span className="w-8 h-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded block"></span>
              <span className="w-8 h-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded block"></span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
