import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-center bg-queen-pink">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl md:text-6xl mb-6 text-queen-black max-w-3xl mx-auto"
        >
          Notre passion, votre charisme.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-gray-700 font-light max-w-2xl mx-auto mb-8 tracking-wide"
        >
          Queen Boutique n'est pas seulement une marque de mode, c'est une déclaration d'indépendance, de grâce et de pouvoir féminin.
        </motion.p>
      </section>

      {/* Story */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1549439602-43ebca2327af?w=800&auto=format&fit=crop" 
              alt="L'Atelier Queen" 
              className="w-full h-[600px] object-cover rounded shadow-lg"
            />
          </div>
          <div className="md:w-1/2">
            <p className="text-pink-600 tracking-widest uppercase text-sm mb-4 font-semibold">L'Histoire de Queen</p>
            <h2 className="font-serif text-3xl md:text-5xl mb-8 leading-tight">Célébrer la femme moderne dans toute sa splendeur.</h2>
            <div className="space-y-6 text-gray-600 font-light leading-relaxed">
              <p>
                Fondée au cœur de Paris en 2024, Queen Boutique est née d'une vision singulière : offrir aux femmes des pièces aux coupes architecturales, composées dans les matières les plus nobles, pour révéler l'assurance qui sommeille en chacune.
              </p>
              <p>
                Le constat était simple. La mode contemporaine nous impose souvent de choisir entre le confort et l'élégance absolue. Nous avons décidé de ne faire aucun compromis. Que vous dirigiez une réunion au sommet ou que vous sirotiez un champagne en terrasse, votre tenue doit être votre meilleure alliée.
              </p>
              <p>
                Chaque création Queen est pensée comme une armure de velours. Douce au toucher, mais puissante dans sa présence. Nous célébrons l'émancipation par le vêtement.
              </p>
            </div>
            
            <div className="mt-12 py-8 border-y border-gray-200">
              <p className="font-serif text-2xl italic text-queen-black">"S'habiller n'est pas se cacher. C'est révéler au monde la reine qu'on s'apprête à être aujourd'hui."</p>
              <p className="mt-4 text-sm text-gray-500 uppercase tracking-widest font-medium">— La Fondatrice, Queen Boutique</p>
            </div>
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-24 bg-gray-50 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-12">Notre Engagement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-medium text-lg mb-4 text-queen-black">Qualité Supérieure</h3>
              <p className="text-gray-600 font-light">Des tissus soigneusement sélectionnés tels que la soie, le lin pur et le cuir vegan haut de gamme.</p>
            </div>
            <div>
              <h3 className="font-medium text-lg mb-4 text-queen-black">Coupes Signature</h3>
              <p className="text-gray-600 font-light">Des designs intemporels qui tombent à la perfection et subliment chaque silhouette.</p>
            </div>
            <div>
              <h3 className="font-medium text-lg mb-4 text-queen-black">Éthique</h3>
              <p className="text-gray-600 font-light">Une production responsable dans des ateliers respectant le savoir-faire artisanal.</p>
            </div>
          </div>
          <div className="mt-16">
            <Link to="/shop" className="inline-flex items-center px-8 py-4 bg-queen-black text-white font-medium hover:bg-gray-800 transition shadow-lg">
              Découvrir nos créations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
