import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, CreditCard, Truck, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', zip: '',
    cardNumber: '', expiry: '', cvv: ''
  });

  const shipping = subtotal > 50 ? 0 : 10.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order placement
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => navigate('/'), 4000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-in fade-in duration-500">
        <h2 className="text-3xl font-extrabold text-text-main mb-4">Your cart is empty</h2>
        <p className="text-text-muted mb-8">Add some products before checking out.</p>
        <Link to="/products" className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary-hover transition-all">
          Browse Products
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center animate-in fade-in duration-500">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center">
            <CheckCircle size={56} className="text-green-500" />
          </div>
        </div>
        <h2 className="text-4xl font-extrabold text-text-main mb-4">Order Placed! 🎉</h2>
        <p className="text-text-muted text-lg mb-2">Thank you for your purchase.</p>
        <p className="text-text-muted mb-8">A confirmation email will be sent to <span className="text-primary font-medium">{form.email}</span></p>
        <p className="text-sm text-text-muted">Redirecting to home in a few seconds...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in duration-500">
      <Link to="/cart" className="inline-flex items-center text-text-muted hover:text-primary mb-8 transition-colors">
        <ArrowLeft size={18} className="mr-2" /> Back to Cart
      </Link>
      <h1 className="text-3xl font-extrabold text-text-main mb-10">Checkout</h1>

      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
        {/* Left — Form */}
        <div className="flex-grow space-y-8">

          {/* Shipping Info */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6">
            <h2 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
              <Truck size={20} className="text-primary" /> Shipping Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-text-muted mb-1">Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} required
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Hamza Sajid" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-text-muted mb-1">Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="hamza@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-text-muted mb-1">Address</label>
                <input name="address" value={form.address} onChange={handleChange} required
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="123 Main Street" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">City</label>
                <input name="city" value={form.city} onChange={handleChange} required
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Lahore" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">ZIP Code</label>
                <input name="zip" value={form.zip} onChange={handleChange} required
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="54000" />
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6">
            <h2 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-primary" /> Payment Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-text-muted mb-1">Card Number</label>
                <input name="cardNumber" value={form.cardNumber} onChange={handleChange} required
                  maxLength={19} placeholder="1234 5678 9012 3456"
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">Expiry Date</label>
                <input name="expiry" value={form.expiry} onChange={handleChange} required
                  placeholder="MM/YY" maxLength={5}
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-muted mb-1">CVV</label>
                <input name="cvv" value={form.cvv} onChange={handleChange} required
                  placeholder="123" maxLength={3} type="password"
                  className="w-full bg-[var(--color-background)] border border-[var(--color-border)] rounded-lg py-2.5 px-4 text-text-main focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Right — Order Summary */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold text-text-main mb-6">Order Summary</h2>
            <ul className="space-y-3 mb-6">
              {cartItems.map(item => (
                <li key={item.id} className="flex justify-between items-center text-sm">
                  <span className="text-text-muted line-clamp-1 flex-grow mr-4">{item.name} <span className="text-text-main">×{item.quantity}</span></span>
                  <span className="font-medium text-text-main flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-[var(--color-border)] pt-4 space-y-2 mb-6 text-sm">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span><span className="text-text-main">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-500 font-medium' : 'text-text-main'}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Tax (8%)</span><span className="text-text-main">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-text-main">Total</span>
              <span className="text-2xl font-extrabold text-primary">${total.toFixed(2)}</span>
            </div>
            <button type="submit"
              className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-bold text-lg transition-all shadow-lg shadow-primary/20 flex justify-center items-center">
              Place Order
            </button>
            <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-text-muted">
              <ShieldCheck size={16} className="text-green-500" />
              <span>Secure, encrypted checkout</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
