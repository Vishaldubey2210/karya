import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'nexora_store_cart';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (product, qty = 1) => {
    const productId = product._id || product.id;
    const maxStock = typeof product.stock === 'number' ? product.stock : 99;
    if (maxStock <= 0) return false;

    setItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        const nextQty = Math.min(maxStock, existing.quantity + qty);
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: nextQty, stock: maxStock } : i
        );
      }
      return [
        ...prev,
        {
          productId,
          name: product.name,
          price: Number(product.price),
          imageUrl: product.imageUrl,
          category: product.category,
          stock: maxStock,
          quantity: Math.min(maxStock, qty),
        },
      ];
    });
    setIsCartOpen(true);
    return true;
  };

  const updateQuantity = (productId, delta) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.productId !== productId) return i;
          const maxStock = typeof i.stock === 'number' ? i.stock : 99;
          const nextQty = Math.min(maxStock, i.quantity + delta);
          return { ...i, quantity: nextQty };
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const cartSubtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};
