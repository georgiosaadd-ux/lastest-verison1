import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Tag } from 'lucide-react';
import { Ebook } from './EbookGrid';
import { useState } from 'react';
import { sanitizeHTML } from '../utils/security';

interface Bundle {
  id: string;
  title: string;
  items: Ebook[];
  discount: number;
  originalPrice: number;
  finalPrice: number;
}

interface CartItem {
  item: Ebook | Bundle;
  quantity: number;
  isBundle: boolean;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number | string, quantity: number, isBundle: boolean) => void;
  onRemoveItem: (id: number | string, isBundle: boolean) => void;
  onCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);

  const subtotal = items.reduce((sum, item) => {
    if (item.isBundle) {
      return sum + (item.item as Bundle).finalPrice * item.quantity;
    }
    return sum + (item.item as Ebook).price * item.quantity;
  }, 0);

  const discount = appliedPromo ? subtotal * (appliedPromo.discount / 100) : 0;
  const total = subtotal - discount;

  const handleApplyPromo = () => {
    // Sanitize promo code input
    const sanitizedCode = sanitizeHTML(promoCode.toUpperCase());
    
    // Example promo codes
    if (sanitizedCode === 'WELCOME10') {
      setAppliedPromo({ code: sanitizedCode, discount: 10 });
    } else if (sanitizedCode === 'SAVE20') {
      setAppliedPromo({ code: sanitizedCode, discount: 20 });
    } else {
      alert('Invalid promo code');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6 text-rose-500" />
                  Shopping Cart
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-2">Add some ebooks to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((cartItem) => {
                    const item = cartItem.item;
                    const isBundle = cartItem.isBundle;
                    const id = isBundle ? (item as Bundle).id : (item as Ebook).id;
                    const price = isBundle ? (item as Bundle).finalPrice : (item as Ebook).price;
                    const image = isBundle ? (item as Bundle).items[0].image : (item as Ebook).image;

                    return (
                      <motion.div
                        key={`${isBundle ? 'bundle' : 'ebook'}-${id}`}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-gray-50 rounded-xl p-4"
                      >
                        <div className="flex gap-4">
                          <img
                            src={image}
                            alt={sanitizeHTML(item.title)}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800 truncate mr-1">
                              {sanitizeHTML(item.title)}
                            </h3>
                            {isBundle && (
                              <p className="text-xs text-rose-600 font-medium">
                                Bundle ({(item as Bundle).items.length} ebooks)
                              </p>
                            )}
                            <p className="text-rose-600 font-bold mt-1">${price.toFixed(2)}</p>
                            
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-2 bg-white rounded-lg">
                                <button
                                  onClick={() => onUpdateQuantity(id, cartItem.quantity - 1, isBundle)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-semibold">{cartItem.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(id, cartItem.quantity + 1, isBundle)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                              
                              <button
                                onClick={() => onRemoveItem(id, isBundle)}
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-200 p-6 space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
                    maxLength={20}
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
                  >
                    <Tag className="w-4 h-4" />
                    Apply
                  </button>
                </div>

                {appliedPromo && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                    <span className="text-green-700 text-sm font-medium">
                      {sanitizeHTML(appliedPromo.code)} applied ({appliedPromo.discount}% off)
                    </span>
                    <button
                      onClick={() => setAppliedPromo(null)}
                      className="text-green-700 hover:text-green-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={onCheckout}
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}