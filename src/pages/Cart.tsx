import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db, collection, addDoc, serverTimestamp } from '../firebase';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';

export function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    
    try {
      setLoading(true);
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        userEmail: user.email,
        items: items,
        total: total,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      alert('Commande validée avec succès !');
      clearCart();
      navigate('/');
    } catch (err) {
      console.error("Erreur lors de la commande", err);
      alert('Erreur lors de la validation de la commande.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h1 className="font-serif text-3xl font-medium mb-6 text-queen-black">Votre Panier est Vide</h1>
        <p className="text-gray-500 mb-8 max-w-md">On dirait que vous n'avez pas encore trouvé la pièce parfaite. Explorez nos collections.</p>
        <Link 
          to="/shop" 
          className="px-8 py-4 bg-queen-black text-white font-medium hover:bg-gray-800 transition-colors inline-block"
        >
          Découvrir la collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <h1 className="font-serif text-4xl mb-12 text-queen-black">Mon Panier</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="hidden border-b border-gray-200 pb-4 mb-6 sm:grid grid-cols-6 gap-4 text-sm font-medium text-gray-500 uppercase tracking-widest">
            <div className="col-span-3">Produit</div>
            <div className="col-span-1 text-center">Prix</div>
            <div className="col-span-1 text-center">Quantité</div>
            <div className="col-span-1 text-right">Total</div>
          </div>
          
          <div className="space-y-6">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.div 
                  key={`${item.product.id}-${item.size}-${item.color}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                  className="flex flex-col sm:grid sm:grid-cols-6 gap-4 items-center border-b border-gray-100 pb-6"
                >
                  <div className="col-span-3 flex w-full gap-4">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-24 h-32 object-cover bg-gray-100"
                    />
                    <div className="flex flex-col justify-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">{item.product.category}</p>
                      <Link to={`/product/${item.product.id}`} className="font-medium text-queen-black hover:underline mb-1">
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-500">Taille: {item.size} | Couleur: {item.color}</p>
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="text-xs text-red-500 flex items-center mt-2 hover:underline w-fit"
                      >
                        <Trash2 className="w-3 h-3 mr-1" /> Supprimer
                      </button>
                    </div>
                  </div>
                  
                  <div className="col-span-1 w-full flex justify-between sm:justify-center items-center">
                    <span className="sm:hidden text-sm text-gray-500">Prix unitaire:</span>
                    <span className="font-serif">{item.product.price.toFixed(2)} TND</span>
                  </div>

                  <div className="col-span-1 border border-gray-200 flex justify-between items-center w-32 sm:w-full mx-auto p-1">
                    <button 
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="p-1 text-gray-500 hover:text-black"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="p-1 text-gray-500 hover:text-black"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="col-span-1 w-full flex justify-between sm:justify-end items-center">
                    <span className="sm:hidden text-sm font-medium">Total:</span>
                    <span className="font-serif font-medium">{(item.product.price * item.quantity).toFixed(2)} TND</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-gray-50 p-8 rounded-sm">
            <h2 className="font-serif text-2xl mb-6">Résumé commun</h2>
            
            <div className="space-y-4 text-sm mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-serif">{total.toFixed(2)} TND</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frais de livraison</span>
                <span className="font-serif text-sm">Calculé à l'étape suivante</span>
              </div>
            </div>

            <div className="flex justify-between mb-8 items-center">
              <span className="font-medium text-lg">Total</span>
              <span className="font-serif text-2xl">{total.toFixed(2)} TND</span>
            </div>

            <div className="mb-6">
              <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Code Promo</p>
              <div className="flex">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="EX: REINE10" 
                  className="flex-1 px-4 py-3 text-sm border border-r-0 border-gray-300 focus:outline-none focus:border-queen-black bg-white"
                />
                <button className="px-4 bg-queen-black text-white text-sm font-medium hover:bg-gray-800 transition">
                  Appliquer
                </button>
              </div>
            </div>

            <button 
              onClick={handleCheckout} 
              disabled={loading}
              className="w-full py-4 bg-queen-black text-white font-medium flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg active:scale-[0.98]"
            >
              {loading ? 'Validation en cours...' : 'Procéder au paiement'} <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            
            <div className="mt-6 flex justify-center items-center gap-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/1200px-Visa.svg.png" className="h-6 grayscale opacity-60" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1200px-Mastercard-logo.svg.png" className="h-6 grayscale opacity-60" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" className="h-5 grayscale opacity-60" alt="PayPal" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
