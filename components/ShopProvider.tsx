'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { products, type Product } from '@/lib/products';

export type CartItem = { key: string; productId: string; metal: string; size: string; quantity: number };
export type Panel = 'bag' | 'wishlist' | 'search' | 'account' | 'appointment' | 'checkout' | null;
type ShopContextValue = {
  cart: CartItem[]; wishlist: string[]; ready: boolean; panel: Panel; setPanel: (p: Panel) => void;
  quick: Product | null; setQuick: (p: Product | null) => void;
  add: (p: Product, metal?: string, size?: string) => void;
  update: (key: string, delta: number) => void; remove: (key: string) => void;
  clear: () => void; toggleWish: (id: string) => void; toast: (message: string) => void;
};
const ShopContext = createContext<ShopContextValue | null>(null);
export const useShop = () => {
  const value = useContext(ShopContext);
  if (!value) throw new Error('ShopProvider is required');
  return value;
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [quick, setQuick] = useState<Product | null>(null);
  const [message, setMessage] = useState('');
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('aigiri-cart') || '[]');
      const wishes = JSON.parse(localStorage.getItem('aigiri-wishlist') || '[]');
      if (Array.isArray(stored)) setCart(stored.filter(item => item && typeof item.key === 'string' && products.some(p => p.id === item.productId && p.metals.includes(item.metal)) && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99 && typeof item.size === 'string'));
      if (Array.isArray(wishes)) setWishlist(wishes.filter(id => typeof id === 'string' && products.some(p => p.id === id)));
    } catch { /* A corrupted local demo state is safely reset. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem('aigiri-cart', JSON.stringify(cart)); } catch { /* Storage may be disabled. */ } }, [cart, ready]);
  useEffect(() => { if (ready) try { localStorage.setItem('aigiri-wishlist', JSON.stringify(wishlist)); } catch { /* Storage may be disabled. */ } }, [wishlist, ready]);
  useEffect(() => { if (!message) return; const id = setTimeout(() => setMessage(''), 3400); return () => clearTimeout(id); }, [message]);
  const toast = useCallback((text: string) => setMessage(text), []);
  const add = useCallback((product: Product, metal = product.metal, size = product.category === 'Rings' ? '12' : 'One size') => {
    const key = `${product.id}-${metal}-${size}`;
    setCart(items => items.some(item => item.key === key) ? items.map(item => item.key === key ? { ...item, quantity: Math.min(99, item.quantity + 1) } : item) : [...items, { key, productId: product.id, metal, size, quantity: 1 }]);
    toast(`${product.name} added to your bag`);
  }, [toast]);
  const update = useCallback((key: string, delta: number) => setCart(items => items.map(item => item.key === key ? { ...item, quantity: Math.min(99, Math.max(1, item.quantity + delta)) } : item)), []);
  const remove = useCallback((key: string) => { setCart(items => items.filter(item => item.key !== key)); toast('Piece removed from your bag'); }, [toast]);
  const clear = useCallback(() => setCart([]), []);
  const toggleWish = useCallback((id: string) => {
    setWishlist(items => items.includes(id) ? items.filter(value => value !== id) : [...items, id]);
    toast('Your private collection has been updated');
  }, [toast]);
  return <ShopContext.Provider value={{cart, wishlist, ready, panel, setPanel, quick, setQuick, add, update, remove, clear, toggleWish, toast}}>
    {children}
    <div className="toast-region" aria-live="polite" aria-atomic="true"><AnimatePresence>{message && <motion.div key={message} className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}><Check size={16}/><span>{message}</span><button aria-label="Dismiss notification" onClick={() => setMessage('')}><X size={15}/></button></motion.div>}</AnimatePresence></div>
  </ShopContext.Provider>;
}
