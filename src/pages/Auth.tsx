import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from '../firebase';
import { auth } from '../firebase';

export function Auth() {
  const navigate = useNavigate();
  const [isLoginState, setIsLoginState] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    setError('');
    setLoading(true);
    
    try {
      if (isLoginState) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/cart'); // Return to cart after success
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') setError('Cet email est déjà utilisé.');
      else if (err.code === 'auth/invalid-credential') setError('Identifiants incorrects.');
      else if (err.code === 'auth/weak-password') setError('Mot de passe trop faible (6 caractères min).');
      else setError('Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-[60vh] flex justify-center">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left side: Login */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-serif text-center md:text-left mb-6">Connectez-vous à votre compte</h2>
          <p className="text-gray-600 mb-8 text-center md:text-left">
            Si vous avez un compte, connectez-vous avec votre adresse e-mail.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium">E-MAIL *</label>
                <span className="text-sm text-red-500">* Champs obligatoires</span>
              </div>
              <input 
                type="email" 
                placeholder="Votre adresse email"
                className="w-full bg-gray-50 border-none px-4 py-3 rounded-md focus:ring-1 focus:ring-gray-300 outline-none"
                value={email} onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe *</label>
              <input 
                type="password"
                placeholder="Votre mot de passe"
                className="w-full bg-gray-50 border-none px-4 py-3 rounded-md focus:ring-1 focus:ring-gray-300 outline-none"
                value={password} onChange={e => setPassword(e.target.value)}
              />
            </div>

            {error && isLoginState && <p className="text-red-500 text-sm">{error}</p>}

            <button 
              type="submit" 
              disabled={loading}
              onClick={() => setIsLoginState(true)}
              className="w-full bg-[#1a1a1a] text-white py-4 rounded-md font-bold text-sm tracking-wide hover:bg-black transition-colors"
            >
              {loading && isLoginState ? 'CHARGEMENT...' : 'CONNEXION'}
            </button>

            <div className="text-center mt-4">
              <button type="button" className="text-sm text-gray-600 hover:underline">Mot de passe oublié ?</button>
            </div>
          </form>
        </div>

        {/* Right side: Register */}
        <div className="flex flex-col border-t md:border-t-0 md:border-l border-gray-100 pt-16 md:pt-0 md:pl-16">
          <h2 className="text-2xl font-serif text-center md:text-left mb-6">Nouveau client</h2>
          <p className="text-gray-600 mb-8 leading-relaxed text-center md:text-left">
            En créant un compte dans notre magasin, vous pourrez passer plus rapidement du processus de commande, enregistrer plusieurs adresses d'expédition, afficher et suivre vos commandes dans votre compte, etc.
          </p>

          {!isLoginState && error && <p className="text-red-500 text-sm mb-4">{error}</p>}

          <button 
            type="button"
            disabled={loading}
            onClick={(e) => {
              if (email && password) {
                setIsLoginState(false);
                handleSubmit(e);
              } else {
                setError('Veuillez remplir email et mot de passe à gauche pour créer un compte.');
                setIsLoginState(false);
              }
            }}
            className="w-full bg-[#1a1a1a] text-white py-4 rounded-md font-bold text-sm tracking-wide hover:bg-black transition-colors md:mt-auto"
          >
           {loading && !isLoginState ? 'CHARGEMENT...' : 'CRÉER UN NOUVEAU COMPTE'}
          </button>
        </div>

      </div>
    </div>
  );
}
