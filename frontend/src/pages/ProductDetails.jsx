import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products as mockProducts, FALLBACK_IMAGE } from '../data/mockData';
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck, RefreshCcw, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error('Product not found on backend');
        const data = await res.json();
        const normalizedProduct = { ...data, id: data._id || data.id };
        setProduct(normalizedProduct);
      } catch (error) {
        console.error("Failed to fetch product from backend, trying mock data.", error);
        const foundProduct = mockProducts.find(p => p.id === id);
        setProduct(foundProduct || null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  if (loading || !product) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Placeholder images for gallery
  const images = product ? [
    product.image || 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&q=80',
    `https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80`,
    `https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80`,
    `https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80`,
  ] : [];

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optional: could show a toast here or redirect
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      {/* Breadcrumb */}
      <nav className="flex mb-8 text-sm text-text-muted">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-text-main font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-[var(--color-surface)] rounded-2xl overflow-hidden border border-[var(--color-border)]">
            <img 
              src={images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover transition-opacity duration-300"
              onError={(e) => { e.target.src = product.image; }} // Fallback if unsplash random fails
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent hover:border-[var(--color-border)]'}`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = product.image || FALLBACK_IMAGE; }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <span className="text-sm text-primary font-bold uppercase tracking-wider mb-2">{product.category}</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main mb-4">{product.name}</h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-3xl font-extrabold text-text-main">${product.price.toFixed(2)}</span>
            <div className="flex items-center text-yellow-400">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} className="text-gray-300" />
              <span className="text-sm text-text-muted ml-2">(128 reviews)</span>
            </div>
          </div>

          <p className="text-text-muted text-lg mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-text-main">Quantity:</span>
              <div className="flex items-center border border-[var(--color-border)] rounded-full">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-text-muted hover:text-primary transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 text-text-muted hover:text-primary transition-colors"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-text-muted">
                {product.stock > 0 ? `${product.stock} items available` : <span className="text-red-500 font-medium">Out of stock</span>}
              </span>
            </div>
          </div>

          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-4 rounded-full font-bold text-lg flex justify-center items-center transition-all ${
              product.stock > 0 
                ? 'bg-primary hover:bg-primary-hover text-white hover:shadow-lg' 
                : 'bg-[var(--color-border)] text-text-muted cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="mr-2" />
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[var(--color-border)]">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
                <Truck size={24} />
              </div>
              <h4 className="font-semibold text-text-main text-sm mb-1">Free Shipping</h4>
              <p className="text-xs text-text-muted">On orders over $50</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
                <RefreshCcw size={24} />
              </div>
              <h4 className="font-semibold text-text-main text-sm mb-1">Easy Returns</h4>
              <p className="text-xs text-text-muted">30-day return policy</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-semibold text-text-main text-sm mb-1">Secure Checkout</h4>
              <p className="text-xs text-text-muted">100% secure payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
