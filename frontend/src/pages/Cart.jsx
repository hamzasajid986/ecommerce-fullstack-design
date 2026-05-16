import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGE } from '../data/mockData';

const Cart = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    subtotal 
  } = useCart();

  const shipping = subtotal > 0 && subtotal > 50 ? 0 : 10.00;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-in fade-in duration-500">
        <div className="flex justify-center mb-6 text-gray-300">
          <ShoppingBag size={80} />
        </div>
        <h2 className="text-3xl font-extrabold text-text-main mb-4">Your cart is empty</h2>
        <p className="text-text-muted mb-8 max-w-md mx-auto">
          Looks like you haven't added anything to your cart yet. Discover our premium collections and find something you love.
        </p>
        <Link 
          to="/products" 
          className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-bold transition-all hover:shadow-lg"
        >
          Start Shopping <ArrowRight className="ml-2" size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      <h1 className="text-3xl font-extrabold text-text-main mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-grow">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden shadow-sm">
            <div className="hidden sm:grid grid-cols-6 gap-4 p-6 border-b border-[var(--color-border)] bg-[var(--color-background)]/50 text-sm font-semibold text-text-main">
              <div className="col-span-3">Product</div>
              <div className="col-span-1 text-center">Price</div>
              <div className="col-span-1 text-center">Quantity</div>
              <div className="col-span-1 text-right">Total</div>
            </div>

            <ul className="divide-y divide-[var(--color-border)]">
              {cartItems.map((item) => (
                <li key={item.id} className="p-6 flex flex-col sm:grid sm:grid-cols-6 gap-4 items-center">
                  <div className="col-span-3 w-full flex items-center space-x-4">
                    <Link to={`/products/${item.id}`} className="flex-shrink-0 w-20 h-20 bg-[var(--color-background)] rounded-xl overflow-hidden border border-[var(--color-border)]">
                      <img src={item.image || FALLBACK_IMAGE} alt={item.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = FALLBACK_IMAGE; }} />
                    </Link>
                    <div className="flex-grow">
                      <Link to={`/products/${item.id}`} className="text-base font-bold text-text-main hover:text-primary transition-colors line-clamp-1">
                        {item.name}
                      </Link>
                      <span className="text-xs text-text-muted mt-1 uppercase block">{item.category}</span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-sm font-medium mt-2 flex items-center hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} className="mr-1" /> Remove
                      </button>
                    </div>
                  </div>
                  
                  <div className="col-span-1 w-full sm:w-auto flex justify-between sm:justify-center items-center mt-4 sm:mt-0">
                    <span className="sm:hidden font-medium text-text-muted">Price:</span>
                    <span className="font-semibold text-text-main">${item.price.toFixed(2)}</span>
                  </div>

                  <div className="col-span-1 w-full sm:w-auto flex justify-between sm:justify-center items-center mt-2 sm:mt-0">
                    <span className="sm:hidden font-medium text-text-muted">Quantity:</span>
                    <div className="flex items-center border border-[var(--color-border)] rounded-full">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 text-text-muted hover:text-primary transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 text-text-muted hover:text-primary transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-span-1 w-full sm:w-auto flex justify-between sm:justify-end items-center mt-2 sm:mt-0">
                    <span className="sm:hidden font-medium text-text-muted">Total:</span>
                    <span className="font-bold text-text-main">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 lg:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-text-main mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span className="font-medium text-text-main">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className="font-medium text-text-main">
                  {shipping === 0 ? <span className="text-green-500">Free</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Tax</span>
                <span className="font-medium text-text-main">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-[var(--color-border)] pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-text-main">Total</span>
                <span className="text-2xl font-extrabold text-primary">${total.toFixed(2)}</span>
              </div>
              <p className="text-xs text-text-muted mt-2 text-right">VAT included where applicable</p>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-bold text-lg transition-colors shadow-lg shadow-primary/20 flex justify-center items-center">
              Proceed to Checkout <ArrowRight size={20} className="ml-2" />
            </button>
            
            <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-text-muted">
              <ShieldCheck size={16} className="text-green-500" />
              <span>Secure, encrypted checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
