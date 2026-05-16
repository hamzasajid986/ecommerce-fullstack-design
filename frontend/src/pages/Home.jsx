import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products as mockProducts, categories, FALLBACK_IMAGE } from '../data/mockData';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Home = () => {
  const { addToCart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        const normalizedData = data.map(p => ({ ...p, id: p._id || p.id }));
        setFeaturedProducts(normalizedData.slice(0, 8));
      } catch (error) {
        console.error("Failed to fetch from backend, using mock data.", error);
        setFeaturedProducts(mockProducts.slice(0, 8));
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-[var(--color-background)]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1600&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            New Collection 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-text-main mb-6 leading-tight">
            Design that <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Elevates Your Life.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted mb-10 max-w-2xl mx-auto">
            Discover a curated collection of premium products. Minimalist design, exceptional quality, and seamless functionality.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/products" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-medium transition-transform hover:scale-105 flex items-center justify-center">
              Shop Now <ArrowRight className="ml-2" size={20} />
            </Link>
            <a href="#categories" className="w-full sm:w-auto px-8 py-4 bg-[var(--color-surface)] hover:bg-[var(--color-background)] text-text-main border border-[var(--color-border)] rounded-full font-medium transition-transform hover:scale-105">
              Explore Categories
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-main mb-4">Shop by Category</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={index} 
              to={`/products?category=${category.toLowerCase()}`}
              className="group relative h-64 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
              <img 
                src={[
                  'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80',
                  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
                  'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80',
                  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&q=80'
                ][index % 4]} 
                alt={category}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20">
                <h3 className="text-xl font-bold text-white mb-1">{category}</h3>
                <span className="text-white/80 text-sm flex items-center group-hover:text-primary transition-colors">
                  Explore <ArrowRight size={16} className="ml-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-text-main mb-4">Featured Products</h2>
              <div className="w-24 h-1 bg-secondary rounded-full"></div>
            </div>
            <Link to="/products" className="hidden sm:flex text-primary hover:text-primary-hover font-medium items-center transition-colors">
              View All <ArrowRight size={20} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group flex flex-col bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative h-64 overflow-hidden bg-[var(--color-background)]">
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
                  {product.stock < 20 && (
                    <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      Low Stock
                    </span>
                  )}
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
          
          <div className="mt-8 text-center sm:hidden">
             <Link to="/products" className="inline-flex text-primary font-medium items-center">
              View All Products <ArrowRight size={20} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-30 blur-2xl rounded-full"></div>
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" 
                  alt="About Aura" 
                  className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full border border-[var(--color-border)]"
                />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div>
                <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Story</span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-text-main mt-2 mb-6 leading-tight">
                  Redefining <br/> Every Day Living.
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              </div>
              <p className="text-xl text-text-muted leading-relaxed">
                Aura was born from a simple idea: that the objects we interact with daily should not only be highly functional but also deeply beautiful. 
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                We obsess over the details, sourcing the finest materials globally to craft products that stand the test of time. Our mission is to elevate your lifestyle through minimalist design and uncompromising quality.
              </p>
              <div className="pt-4">
                <Link to="/products" className="inline-flex items-center px-8 py-4 bg-[var(--color-background)] hover:bg-[var(--color-border)] text-text-main border border-[var(--color-border)] rounded-full font-bold transition-all hover:shadow-lg">
                  Discover Our Collection <ArrowRight className="ml-2" size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
