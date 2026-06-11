import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl md:text-5xl mb-4 text-queen-black"
        >
          Contactez-nous
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 font-light max-w-lg mx-auto"
        >
          Notre service client est à votre disposition pour vous accompagner et répondre à toutes vos questions.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-serif text-2xl mb-8">Envoyez-nous un message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-queen-black transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-queen-black transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-queen-black transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
              <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-queen-black transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-queen-black transition-colors"></textarea>
            </div>
            <button type="button" className="px-8 py-4 bg-queen-black text-white font-medium hover:bg-gray-800 transition-colors inline-block w-full sm:w-auto">
              Envoyer le message
            </button>
          </form>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-queen-pink p-12 flex flex-col justify-center"
        >
          <h2 className="font-serif text-2xl mb-8">Informations de contact</h2>
          <div className="space-y-6 mb-12">
            <div className="flex items-start">
              <MapPin className="w-6 h-6 mr-4 text-queen-black shrink-0" />
              <div>
                <p className="font-medium">Queen Boutique Paris</p>
                <p className="text-gray-600 font-light mt-1">12 Avenue Montaigne<br/>75008 Paris, France</p>
              </div>
            </div>
            <div className="flex items-start">
              <Phone className="w-6 h-6 mr-4 text-queen-black shrink-0" />
              <div>
                <p className="font-medium">Téléphone</p>
                <p className="text-gray-600 font-light mt-1">+33 1 23 45 67 89</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="w-6 h-6 mr-4 text-queen-black shrink-0" />
              <div>
                <p className="font-medium">Email</p>
                <p className="text-gray-600 font-light mt-1">contact@queenboutique.fr</p>
              </div>
            </div>
          </div>

          <h3 className="font-serif text-xl mb-4">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a href="#" className="p-3 bg-white rounded-full hover:bg-gray-100 transition"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-3 bg-white rounded-full hover:bg-gray-100 transition"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="p-3 bg-white rounded-full hover:bg-gray-100 transition"><Twitter className="w-5 h-5" /></a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
