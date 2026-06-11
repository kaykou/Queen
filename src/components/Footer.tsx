import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-queen-pink text-queen-black py-16 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <Link to="/" className="font-serif text-3xl font-semibold tracking-widest uppercase mb-4 block">
            Queen
          </Link>
          <p className="text-gray-600 text-sm mb-6 max-w-sm">
            Deviens la reine de ton style avec nos collections élégantes et intemporelles, conçues pour sublimer chaque femme.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white rounded-full hover:bg-pink-100 transition"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white rounded-full hover:bg-pink-100 transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="p-2 bg-white rounded-full hover:bg-pink-100 transition"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-serif font-medium text-lg mb-4">Boutique</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/shop" className="hover:text-pink-600 transition">Nouvelle Collection</Link></li>
            <li><Link to="/shop" className="hover:text-pink-600 transition">Robes d'été</Link></li>
            <li><Link to="/shop" className="hover:text-pink-600 transition">Vestes & Manteaux</Link></li>
            <li><Link to="/shop" className="hover:text-pink-600 transition">Accessoires</Link></li>
            <li><Link to="/shop" className="hover:text-pink-600 text-pink-600 transition">Promotions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-medium text-lg mb-4">Aide & Info</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="#" className="hover:text-pink-600 transition">FAQ</Link></li>
            <li><Link to="#" className="hover:text-pink-600 transition">Livraison & Retours</Link></li>
            <li><Link to="#" className="hover:text-pink-600 transition">Suivre ma commande</Link></li>
            <li><Link to="#" className="hover:text-pink-600 transition">Guide des tailles</Link></li>
            <li><Link to="/contact" className="hover:text-pink-600 transition">Nous contacter</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-medium text-lg mb-4">Newsletter</h4>
          <p className="text-gray-600 text-sm mb-4">Inscrivez-vous pour recevoir un accès anticipé aux nouveautés, aux ventes et plus encore.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Votre email" 
              className="px-4 py-2 w-full outline-none text-sm border-b border-gray-300 bg-transparent focus:border-pink-500 transition-colors"
            />
            <button type="submit" className="px-4 py-2 bg-queen-black text-white ml-2 rounded hover:bg-gray-800 transition">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-pink-200 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Queen Boutique. Tous droits réservés.</p>
        <div className="space-x-4 mt-4 md:mt-0">
          <Link to="#" className="hover:text-queen-black">Politique de confidentialité</Link>
          <Link to="#" className="hover:text-queen-black">Conditions d'utilisation</Link>
        </div>
      </div>
    </footer>
  );
}
