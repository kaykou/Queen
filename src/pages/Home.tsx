import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Star, Heart } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';

export function Home() {
  const { products, loading } = useProducts();

  // Pick some top products for home page
  const featured = products.filter(p => p.isPopular).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white mt-16 px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal tracking-wide mb-6"
          >
            Deviens la reine<br/>de ton style
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl font-light mb-10 max-w-lg mx-auto"
          >
            Découvre notre nouvelle collection alliant élégance, confort et raffinement.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/shop" 
              className="px-8 py-4 bg-white text-queen-black font-medium tracking-wide hover:bg-queen-pink transition-colors duration-300 flex items-center shadow-[0_0_20px_rgba(253,242,248,0.4)]"
            >
              Découvrir la collection <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link 
              to="/nouveautes" 
              className="px-8 py-4 bg-transparent border border-white text-white font-medium tracking-wide hover:bg-white/10 transition-colors duration-300"
            >
              Nouveautés
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Les Favoris</h2>
          <p className="text-gray-500 font-light">Les pièces les plus convoitées par nos reines.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map(n => (
              <div key={n} className="w-full h-96 bg-gray-100 animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.length > 0 ? featured.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            )) : products.slice(0,4).map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </section>

      {/* About / Story Section */}
      <section className="py-24 bg-queen-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <motion.img 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              src="https://images.unsplash.com/photo-1579577239203-0c4a4f0b3558?w=800&auto=format&fit=crop" 
              alt="Notre histoire" 
              className="rounded shadow-2xl object-cover h-[500px] w-full"
            />
          </div>
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-5xl mb-6 leading-tight">L'Élégance à la Française</h2>
              <p className="text-gray-600 mb-6 font-light leading-relaxed">
                Née de la passion pour la haute couture et le raffinement, Queen Boutique célèbre la puissance et la beauté de chaque femme. Nous sélectionnons avec soin des matières nobles et des coupes parfaites.
              </p>
              <p className="text-gray-600 mb-8 font-light leading-relaxed">
                Chaque pièce est une promesse d'élégance, conçue pour vous accompagner de vos journées les plus intenses à vos soirées les plus mémorables. Empruntez notre vision, et devenez la reine de votre propre histoire.
              </p>
              <Link to="/about" className="inline-flex items-center text-queen-black font-medium border-b border-black pb-1 hover:text-pink-600 hover:border-pink-600 transition-colors">
                Lire notre histoire <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}
