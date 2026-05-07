'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import CheckoutForm from './CheckoutForm';

type CartItem = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  cartTotal: number;
  cartCount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Reset checkout view when cart is closed
  useEffect(() => {
    if (!isCartOpen) setIsCheckout(false);
  }, [isCartOpen]);

  // Load from local storage on boot
  useEffect(() => {
    const saved = localStorage.getItem('brand-cart');
    if (saved) setCart(JSON.parse(saved));
    setIsMounted(true);
  }, []);

  // Save to local storage whenever cart changes
  useEffect(() => {
    if (isMounted) localStorage.setItem('brand-cart', JSON.stringify(cart));
  }, [cart, isMounted]);

  const addToCart = (product: CartItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true); // Automatically slide open cart when adding
  };

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id));
  
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isCartOpen, setIsCartOpen, cartTotal, cartCount }}>
      {children}
      
      {/* THE GLOBAL CART SIDEBAR */}
      <AnimatePresence>
        {isCartOpen && isMounted && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[90]"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-slate-100 z-[100] p-8 flex flex-col font-sans text-slate-900 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black tracking-tighter uppercase">
                  {isCheckout ? 'Checkout' : 'Your Bag'}
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-black">
                  <X size={24} />
                </button>
              </div>

              {isCheckout ? (
                <div className="flex-1 min-h-0">
                  <CheckoutForm onBack={() => setIsCheckout(false)} total={cartTotal} />
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto flex flex-col gap-6 scrollbar-hide">
                    {cart.length === 0 ? (
                      <div className="m-auto text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                          <ShoppingBag size={32} />
                        </div>
                        <p className="text-slate-400 font-medium italic">Your bag is currently empty.</p>
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.id} className="flex gap-5 items-center bg-slate-50/50 p-4 rounded-2xl border border-slate-100 group transition-all">
                          <div className="w-20 h-24 bg-white rounded-xl overflow-hidden border border-slate-100 flex-shrink-0">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={item.title} crossOrigin="anonymous" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-300 font-bold uppercase">No Image</div>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-slate-900 line-clamp-1 text-sm uppercase tracking-tight">{item.title}</h4>
                            <p className="text-slate-500 font-medium text-xs mt-1">Premium Collection</p>
                            <div className="flex justify-between items-end mt-2">
                              <p className="text-slate-900 font-bold">Rs. {item.price}</p>
                              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Qty: {item.quantity}</p>
                            </div>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="pt-8 border-t border-slate-100 mt-8">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-slate-500 font-medium uppercase tracking-widest text-xs">Subtotal</span>
                        <span className="text-2xl font-bold text-slate-900 tracking-tighter">Rs. {cartTotal}</span>
                      </div>
                      <button 
                        onClick={() => setIsCheckout(true)}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-200"
                      >
                        Checkout Now
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
