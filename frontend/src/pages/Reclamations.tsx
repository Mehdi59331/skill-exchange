import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/client';
import { AlertCircle, Send, CheckCircle, Clock, MessageSquare } from 'lucide-react';
import Chat from '../components/Chat';

interface Reclamation {
  id: number;
  sujet: string;
  description: string;
  statut: 'PENDING' | 'RESOLVED';
  dateReclamation: string;
  reponse?: string;
  dateReponse?: string;
}

const Reclamations: React.FC = () => {
  const [reclamations, setReclamations] = useState<Reclamation[]>([]);
  const [formData, setFormData] = useState({ sujet: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [activeChat, setActiveChat] = useState<number | null>(null);

  const fetchReclamations = async () => {
    try {
      const response = await api.get('/reclamations/my-reclamations');
      setReclamations(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReclamations();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/reclamations', formData);
      setSuccess(true);
      setFormData({ sujet: '', description: '' });
      fetchReclamations();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Support & Réclamations</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form & History Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* New Ticket Form */}
            <div className="bg-white p-6 rounded-3xl border shadow-sm">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Send className="text-blue-600 w-5 h-5" />
                Nouveau Ticket
              </h2>
              {success && (
                <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-xl text-sm flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Ticket envoyé avec succès !
                </div>
              )}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Sujet</label>
                  <input 
                    type="text" 
                    className="w-full p-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                    value={formData.sujet}
                    onChange={(e) => setFormData({...formData, sujet: e.target.value})}
                    placeholder="Ex: Problème de crédits"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Description</label>
                  <textarea 
                    rows={3}
                    className="w-full p-2.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Détaillez votre problème ici..."
                    required
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full md:w-auto px-8 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Soumettre le Ticket
                  </button>
                </div>
              </form>
            </div>

            {/* History List */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                <Clock className="text-gray-400 w-5 h-5" />
                Historique des Tickets
              </h2>
              
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : reclamations.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-dashed text-center text-gray-400">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-10" />
                  Vous n'avez soumis aucun ticket pour le moment.
                </div>
              ) : (
                reclamations.map((r) => (
                  <div key={r.id} className={`bg-white p-6 rounded-2xl border transition shadow-sm hover:shadow-md ${activeChat === r.id ? 'ring-2 ring-blue-500 border-transparent' : ''}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg">{r.sujet}</h3>
                        <p className="text-[10px] text-gray-400 font-medium uppercase mt-0.5">
                          Envoyé le {new Date(r.dateReclamation).toLocaleString()}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${r.statut === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                        {r.statut}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">{r.description}</p>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
                      <div className="flex-1">
                        {r.reponse && (
                          <div className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                            <CheckCircle className="w-4 h-4" /> Réponse de l'admin disponible
                          </div>
                        )}
                      </div>
                      
                      <button 
                        onClick={() => setActiveChat(activeChat === r.id ? null : r.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition ${activeChat === r.id ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                      >
                        <MessageSquare className="w-4 h-4" /> 
                        {r.statut === 'RESOLVED' ? 'Voir Discussion' : 'Discuter avec l\'Admin'}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            {activeChat ? (
              <div className="sticky top-24">
                <Chat 
                  contextId={activeChat} 
                  contextType="reclamation" 
                  recipientName="Support Administratif"
                />
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed rounded-3xl p-12 text-center text-gray-400 sticky top-24">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Sélectionnez une réclamation pour ouvrir le chat avec l'administration.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reclamations;
