import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { products as mockProducts, categories, FALLBACK_IMAGE } from '../data/mockData';
import { Filter, ShoppingBag, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Products = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        // Normalize _id to id if coming from backend
        const normalizedData = data.map(p => ({ ...p, id: p._id || p.id }));
        setProducts(normalizedData);
      } catch (error) {
        console.error("Failed to fetch from backend, using mock data.", error);
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by search term
    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // Sort
    if (sortBy === 'price-low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-text-main mb-4">All Products</h1>
        <p className="text-text-muted text-lg max-w-2xl">
          Explore our complete collection of premium items designed to enhance your everyday experiences.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar / Filters */}
        <div className="w-full md:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-lg font-bold text-text-main mb-4 flex items-center">
              <Filter size={20} className="mr-2" /> Filters
            </h3>
            
            {/* Search */}
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
              <Search size={18} className="absolute right-3 top-2.5 text-gray-400" />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h4 className="font-semibold text-text-main mb-3">Categories</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`text-sm ${selectedCategory === 'All' ? 'text-primary font-medium' : 'text-text-muted hover:text-text-main'}`}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`text-sm ${selectedCategory === category ? 'text-primary font-medium' : 'text-text-muted hover:text-text-main'}`}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Sort */}
            <div>
              <h4 className="font-semibold text-text-main mb-3">Sort By</h4>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          {/* Active filters display */}
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-text-muted">
              Showing <span className="font-semibold text-text-main">{filteredProducts.length}</span> results
            </span>
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                {selectedCategory}
                <button onClick={() => setSelectedCategory('All')} className="ml-2 hover:text-primary-hover">&times;</button>
              </span>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-56 overflow-hidden bg-[var(--color-background)]">
                    <Link to={`/products/${product.id}`}>
                      <img 
                        src={product.image || FALLBACK_IMAGE} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                      />
                    </Link>
                    <button 
                      onClick={() => addToCart(product)}
                      className="absolute bottom-4 right-4 bg-[var(--color-surface)]/90 backdrop-blur-sm p-3 rounded-full text-text-main hover:text-primary hover:bg-[var(--color-surface)] shadow-lg transition-all transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100"
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                  <div className="p-5 flex-grow flex flex-col">
                    <span className="text-xs text-text-muted mb-2 uppercase tracking-wider">{product.category}</span>
                    <Link to={`/products/${product.id}`} className="text-lg font-bold text-text-main mb-2 hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </Link>
                    <div className="mt-auto flex justify-between items-center">
                      <span className="text-xl font-extrabold text-text-main">${product.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
              <h3 className="text-xl font-bold text-text-main mb-2">No products found</h3>
              <p className="text-text-muted mb-6">We couldn't find anything matching your search criteria.</p>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
