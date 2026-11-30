import { useState } from 'react';
import { X, Plus, Minus, ShoppingBag, CheckCircle2, AlertCircle, Loader2, Info } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { placeOrder } from '../services/api.js';
import { formatINR } from '../utils/currency.js';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (!isCartOpen) return null;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (submitting || items.length === 0) return;

    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await placeOrder({
        customerName,
        email,
        phone,
        shippingAddress,
        items,
      });
      clearCart();
      setCheckoutOpen(false);
      setCustomerName('');
      setEmail('');
      setPhone('');
      setShippingAddress('');
      setFeedback({
        type: 'success',
        message: res.message || 'Order inquiry saved!',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err.response?.data?.message ||
          'Could not submit order. Please ensure MongoDB is connected.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111827]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div className="flex h-[100dvh] w-full max-w-full flex-col bg-white shadow-2xl sm:max-w-md">
        {/* Header (nodusworks minimal style) */}
        <div className="flex items-center justify-between border-b border-[#E5E5E0] px-6 py-5">
          <h2 className="font-display text-lg font-semibold text-[#111827]">Your Cart</h2>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#6B7280] tabular-nums">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="rounded-full p-1 text-[#111827] hover:bg-[#F6F6F4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {feedback && (
            <div
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`mb-4 flex items-start gap-2.5 border p-3.5 text-xs ${
                feedback.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ShoppingBag className="h-10 w-10 text-[#D1D5DB] stroke-[1.5]" aria-hidden="true" />
              <p className="mt-4 font-editorial text-lg font-semibold text-[#111827]">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Explore the catalogue to add curated items.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E5E0]">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-5">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    width="72"
                    height="90"
                    className="h-22 w-18 shrink-0 bg-[#F3F3F0] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xs font-medium text-[#111827] leading-snug">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold text-[#111827] tabular-nums">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D1D5DB] text-[#111827] hover:border-[#111827]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="text-xs font-semibold text-[#111827] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, 1)}
                          disabled={typeof item.stock === 'number' && item.quantity >= item.stock}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D1D5DB] text-[#111827] hover:border-[#111827] disabled:opacity-40"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId)}
                        className="text-[11px] text-[#6B7280] underline-offset-2 hover:text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {checkoutOpen && items.length > 0 && (
            <form onSubmit={handleCheckout} className="mt-5 space-y-3 border-t border-[#E5E5E0] pt-5">
              <div className="flex items-start gap-2 border border-[#E5E5E0] bg-[#F6F6F4] p-3 text-[11px] text-[#4B5563]">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16386D]" aria-hidden="true" />
                <span>
                  Demo Order Checkout: No payment card details collected. Submits order inquiry to MongoDB.
                </span>
              </div>
              <h3 className="text-xs font-semibold tracking-wider text-[#111827] uppercase">
                Shipping Details
              </h3>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-[#E5E5E0] px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-[#E5E5E0] px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#E5E5E0] px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />
              <textarea
                rows={2}
                required
                placeholder="Delivery Address (City, State, PIN)"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full border border-[#E5E5E0] px-3 py-2 text-xs focus:border-[#111827] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-4 py-3 text-xs font-semibold text-white hover:bg-[#16386D] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  `Confirm Demo Order (${formatINR(cartSubtotal)})`
                )}
              </button>
            </form>
          )}
        </div>

        {/* Footer (nodusworks minimal action pills) */}
        {items.length > 0 && (
          <div className="border-t border-[#E5E5E0] bg-white px-6 py-5">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Shipping</span>
              <span>Complimentary over ₹1,999</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm font-semibold text-[#111827]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
            </div>

            {!checkoutOpen && (
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full rounded-full border border-[#111827] py-2.5 text-xs font-medium text-[#111827] transition-colors hover:bg-[#F6F6F4]"
                >
                  Continue Shopping
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full rounded-full bg-[#111827] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#16386D]"
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
