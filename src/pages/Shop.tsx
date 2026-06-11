import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { Filter, SlidersHorizontal } from 'lucide-react';

export function Shop() {
  const { products, loading } = useProducts();
  const [filterCategory, setFilterCategory] = useState<string>('Tout');
  const [sortBy, setSortBy] = useState<string>('newest');
  
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('q') || '';

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  // Categories extraction
  const categories = ['Tout', ...Array.from(new Set(products.map(p => p.category)))];

  // Filtering & Sorting
  let displayedProducts = [...products];

  if (filterCategory !== 'Tout') {
    displayedProducts = displayedProducts.filter(p => p.category === filterCategory);
  }
  
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    displayedProducts = displayedProducts.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  if (sortBy === 'price-low') {
    displayedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    displayedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    displayedProducts.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
  } else {
    // newest
    displayedProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      
      <div className="mb-12 text-center">
        <h1 className="font-serif text-4xl mb-4">La Boutique</h1>
        <p className="text-gray-500 font-light">
          {searchQuery ? `Résultats pour "${searchQuery}"` : 'Explorez notre collection de luxe.'}
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-100 gap-4">
        {/* Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-gray-400 mr-2" />
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 text-sm whitespace-nowrap rounded-full transition-colors ${
                filterCategory === cat 
                  ? 'bg-queen-black text-white' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center">
          <SlidersHorizontal className="w-4 h-4 text-gray-400 mr-2" />
          <select 
            className="text-sm border-none bg-transparent focus:ring-0 text-gray-600 cursor-pointer outline-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Nouveautés</option>
            <option value="price-low">Prix : croissant</option>
            <option value="price-high">Prix : décroissant</option>
            <option value="popular">Popularité</option>
          </select>
        </div>
      </div>

      {displayedProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          Aucun produit ne correspond à vos filtres.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      )}

    </div>
  );
}
