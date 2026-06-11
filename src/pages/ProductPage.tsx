import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import { ChevronLeft, Minus, Plus, ShoppingBag } from 'lucide-react';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  // Initialize selected defaults once product loads
  React.useEffect(() => {
    if (product) {
      if (product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (loading) return (
    <div className="pt-24 min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
    </div>
  );

  if (error || !product) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-serif mb-4">Produit introuvable</h2>
        <button onClick={() => navigate('/shop')} className="text-pink-600 hover:underline">
          Retour à la boutique
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    // Could add toast here
  };

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-sm text-gray-500 hover:text-queen-black mb-8 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 mr-1" /> Retour
      </button>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Product Image Gallery */}
        <motion.div 
          className="md:w-1/2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Product Details */}
        <motion.div 
          className="md:w-1/2 flex flex-col pt-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-sm text-gray-500 tracking-widest uppercase mb-2">{product.category}</p>
          <h1 className="font-serif text-3xl md:text-5xl text-queen-black mb-4">{product.name}</h1>
          <p className="text-2xl font-serif text-gray-900 mb-6">{product.price.toFixed(2)} TND</p>
          
          <div className="prose prose-sm text-gray-600 mb-8 font-light">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6 mb-8">
            {/* Colors */}
            <div>
              <h3 className="text-sm font-medium text-queen-black mb-3">Couleur</h3>
              <div className="flex space-x-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border text-sm transition-all ${
                      selectedColor === color 
                      ? 'border-queen-black text-queen-black' 
                      : 'border-gray-200 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex justify-between mb-3">
                <h3 className="text-sm font-medium text-queen-black">Taille</h3>
                <button className="text-xs text-gray-500 underline">Guide des tailles</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 flex items-center justify-center border text-sm transition-all ${
                      selectedSize === size 
                      ? 'bg-queen-black text-white border-queen-black' 
                      : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-sm font-medium text-queen-black mb-3">Quantité</h3>
              <div className="flex items-center border border-gray-200 w-32">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-3 text-gray-500 hover:text-black transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="flex-1 text-center text-sm font-medium">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-3 text-gray-500 hover:text-black transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={handleAddToCart}
            className="w-full py-4 bg-queen-black text-white font-medium flex items-center justify-center hover:bg-gray-900 transition-colors shadow-lg active:scale-[0.98]"
          >
            <ShoppingBag className="w-5 h-5 mr-2" />
            Ajouter au panier
          </button>
          
          <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4 text-sm text-gray-500">
            <div>✓ Livraison offerte dès 150€</div>
            <div>✓ Retours gratuits sous 30 jours</div>
            <div>✓ Paiement 100% sécurisé</div>
            <div>✓ Emballage cadeau disponible</div>
          </div>

        </motion.div>
      </div>
    </div>
  );
}
