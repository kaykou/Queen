import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useProducts } from '../hooks/useProducts';
import { X } from 'lucide-react';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, db } from '../firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, getDoc, setDoc } from 'firebase/firestore';

export function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [error, setError] = useState('');
  
  const { products, refetch } = useProducts();
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    imageUrl: '',
    sizes: 'S, M, L',
    colors: 'Noir'
  });
  const [isUploading, setIsUploading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setIsLoggedIn(true);
        setUserEmail(user.email);
        
        // Ensure they have an admin document if it's the required email
        if (user.email === 'phipis721@gmail.com') {
          const makeAdmin = async () => {
             const dr = doc(db, 'admins', user.uid);
             const ds = await getDoc(dr);
             if (!ds.exists()) {
               await setDoc(dr, {
                 email: user.email,
                 createdAt: serverTimestamp()
               });
             }
          };
          makeAdmin();
        }
        
      } else {
        setIsLoggedIn(false);
        setUserEmail(null);
      }
    });
    return () => unsub();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setError('');
    } catch (err: any) {
      console.error(err);
      setError('Erreur de connexion');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const data = new FormData();
      data.append('file', file);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: data
      });
      
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Erreur d\'upload');
      }
      
      const result = await response.json();
      setFormData(prev => ({ ...prev, imageUrl: result.url }));
    } catch (err: any) {
      console.error(err);
      alert("Erreur lors de l'upload: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Toutes les suppressions sont définitives. Continuer ?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err: any) {
      console.error(err);
      alert("Erreur lors de la suppression: " + err.message);
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      name: '',
      price: '',
      description: '',
      category: 'Robes',
      imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop',
      sizes: 'S, M, L',
      colors: 'Noir'
    });
    setIsModalOpen(true);
  };
  
  const handleOpenEdit = (p: Product) => {
    setEditingId(p.id);
    setFormData({
      name: p.name,
      price: p.price.toString(),
      description: p.description,
      category: p.category,
      imageUrl: p.imageUrl,
      sizes: p.sizes.join(', '),
      colors: p.colors.join(', ')
    });
    setIsModalOpen(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      price: parseFloat(formData.price),
      description: formData.description,
      category: formData.category,
      imageUrl: formData.imageUrl,
      sizes: formData.sizes.split(',').map(s => s.trim()).filter(Boolean),
      colors: formData.colors.split(',').map(c => c.trim()).filter(Boolean),
      isNew: true,
      isPopular: false,
      updatedAt: serverTimestamp()
    };
    
    try {
      if (editingId) {
        await updateDoc(doc(db, 'products', editingId), payload);
      } else {
        await addDoc(collection(db, 'products'), {
          ...payload,
          createdAt: serverTimestamp()
        });
      }
      setIsModalOpen(false);
    } catch (err: any) {
      console.error(err);
      alert("Erreur serveur: " + err.message);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-sm text-center">
          <h2 className="text-2xl font-serif text-center mb-6">Accès Réservé</h2>
          {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
          <p className="text-gray-500 text-sm mb-6">Vous devez vous connecter avec un compte administrateur autorisé pour accéder à ce dashboard.</p>
          <button onClick={handleLogin} className="w-full bg-queen-black text-white py-3 rounded font-medium hover:bg-gray-800 transition">
            Se connecter avec Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      {/* Topbar */}
      <div className="bg-white px-6 py-4 flex justify-between items-center border-b border-gray-200">
        <h1 className="text-xl font-bold">Queen - Dashboard d'Administration</h1>
        <button onClick={handleLogout} className="text-sm font-medium text-red-600 hover:text-red-800">
          Déconnexion
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold bg-white p-4 rounded shadow-sm flex-1 mr-4">Gestion des Produits : {products.length}</h2>
          <button 
            onClick={handleOpenAdd}
            className="bg-pink-600 text-white px-6 py-4 font-medium rounded shadow-sm hover:bg-pink-700 transition"
          >
            + Ajouter un Produit
          </button>
        </div>

        <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200 mb-20">
          <table className="w-full text-left border-collapse disabled">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm md:text-base">
                <th className="py-3 px-4 font-semibold">Image</th>
                <th className="py-3 px-4 font-semibold">Nom</th>
                <th className="py-3 px-4 font-semibold">Prix</th>
                <th className="py-3 px-4 font-semibold">Catégorie</th>
                <th className="py-3 px-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <img src={product.imageUrl} alt={product.name} className="w-12 h-16 object-cover rounded" />
                  </td>
                  <td className="py-3 px-4 font-medium">{product.name}</td>
                  <td className="py-3 px-4">{product.price.toFixed(2)} TND</td>
                  <td className="py-3 px-4"><span className="bg-gray-200 px-2 py-1 rounded text-xs">{product.category}</span></td>
                  <td className="py-3 px-4 text-right space-x-3">
                    <button onClick={() => handleOpenEdit(product)} className="text-blue-600 hover:underline text-sm font-medium">Éditer</button>
                    <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:underline text-sm font-medium">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="p-6">
              <h2 className="text-2xl font-serif mb-6">{editingId ? 'Modifier Produit' : 'Ajouter Produit'}</h2>
              
              <form onSubmit={handleSubmitForm} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit</label>
                    <input 
                      type="text" required
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Prix (TND)</label>
                    <input 
                      type="number" step="0.01" required
                      value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
                      className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                    <input 
                      type="text" required
                      value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image du produit</label>
                    <div className="space-y-2">
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={isUploading}
                        className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-queen-black hover:file:bg-gray-200"
                      />
                      {isUploading && <p className="text-sm text-blue-600">Téléchargement en cours...</p>}
                      <input 
                        type="text" required placeholder="Ou entrez une URL d'image existante"
                        value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                        className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    required rows={3}
                    value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tailles (séparées par des virgules)</label>
                    <input 
                      type="text" required
                      value={formData.sizes} onChange={e => setFormData({...formData, sizes: e.target.value})}
                      className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Couleurs (séparées par des virgules)</label>
                    <input 
                      type="text" required
                      value={formData.colors} onChange={e => setFormData({...formData, colors: e.target.value})}
                      className="w-full border rounded px-3 py-2 text-sm outline-none focus:border-queen-black"
                    />
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end gap-3 border-t mt-6">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded font-medium hover:bg-gray-50">Annuler</button>
                  <button type="submit" className="px-4 py-2 bg-queen-black text-white rounded font-medium hover:bg-gray-800">
                    {editingId ? 'Mettre à jour' : 'Ajouter'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
