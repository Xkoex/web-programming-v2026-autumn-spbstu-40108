import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // استعادة السلة من localStorage
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('gadgetHubCart')) || []; } catch { return []; }
  });

  // حفظ السلة تلقائياً في المتصفح عند أي تغيير
  useEffect(() => {
    localStorage.setItem('gadgetHubCart', JSON.stringify(cartItems));
  }, [cartItems]);

  // إضافة منتج (أو زيادة الكمية إذا كان موجوداً)
  const addToCart = product => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // تعديل الكمية (+ أو -) مع ضمان ألا تقل عن 1
  const updateQuantity = (id, amount) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  };

  // حذف منتجات محددة
  const removeItems = ids => {
    setCartItems(prev => prev.filter(item => !ids.includes(item.id)));
  };

  const clearCart = () => setCartItems([]);

  // حساب العدد الإجمالي والإجمالي المالي
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.every(item => Number.isFinite(item.price))
    ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) : null;

  const value = useMemo(() => ({
    cartItems, addToCart, updateQuantity, removeItems, clearCart, totalCount, totalPrice
  }), [cartItems, totalCount, totalPrice]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { return useContext(CartContext); }