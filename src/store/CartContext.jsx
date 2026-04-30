import { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, qty = 1) => {
    const normalized = {
      ...product,
      product_id: product.product_id || product.id,
      unit_price: product.unit_price || product.price,
      stock_qty: product.stock_qty || product.stock,
    };

    setCart(prev => {
      const existing = prev.find(p => p.product_id === normalized.product_id);

      if (existing) {
        return prev.map(p =>
          p.product_id === normalized.product_id
            ? { ...p, qty: p.qty + qty }
            : p
        );
      }

      return [...prev, { ...normalized, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.product_id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;

    setCart(prev =>
      prev.map(p =>
        p.product_id === id ? { ...p, qty } : p
      )
    );
  };

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      return sum + item.unit_price * item.qty;
    }, 0);
  }, [cart]);

  const discount = 0;
  const shipping = 150;
  const total = subtotal - discount + shipping;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        subtotal,
        discount,
        shipping,
        total
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);