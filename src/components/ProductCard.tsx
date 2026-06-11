import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ProductCard({ product, index }: { product: Product, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Default size and color for quick add
    const defaultSize = product.sizes[0] || 'Unique';
    const defaultColor = product.colors[0] || 'Défaut';
    addToCart(product, defaultSize, defaultColor, 1);
    
    // Create a tiny visual notification later if we want, or just navigate to cart?
    // Let's just stay on page for quick add.
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded bg-gray-100 mb-4 shadow-sm">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          
          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-white text-xs font-semibold px-2 py-1 uppercase tracking-wider backdrop-blur-md bg-opacity-80">
                Nouveau
              </span>
            )}
            {product.isPopular && (
              <span className="bg-queen-pink-dark text-queen-black text-xs font-semibold px-2 py-1 uppercase tracking-wider">
                Populaire
              </span>
            )}
          </div>

          {/* Quick Actions overlay */}
          <div 
            className={`absolute bottom-0 left-0 w-full p-4 flex justify-center gap-3 transition-all duration-300 ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <button 
              onClick={handleQuickAdd}
              className="bg-white/90 backdrop-blur-md hover:bg-queen-black hover:text-white p-3 flex-grow text-center text-sm font-medium transition flex justify-center shadow-lg"
            >
              Ajouter
            </button>
          </div>

          {/* Favorite heart */}
          <button 
            onClick={handleFavorite}
            className="absolute top-3 right-3 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-gray-600'}`} />
          </button>
        </div>

        <div className="space-y-1 text-left">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{product.category}</p>
          <h3 className="font-medium text-queen-black truncate">{product.name}</h3>
          <p className="text-gray-900 font-serif">{product.price.toFixed(2)} TND</p>
        </div>
      </Link>
    </motion.div>
  );
}
