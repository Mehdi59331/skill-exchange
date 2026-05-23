import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/client';
import { Clock, CheckCircle, XCircle, MapPin, Link as LinkIcon, User, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Chat from '../components/Chat';

interface Seance {
  id: number;
  dateSeance: string;
  heureDebut: string;
  duree: number;
  mode: 'ONLINE' | 'IN_PERSON';
  lieuOuLien: string;
  statut: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
  competence: { nomCompetence: string };
  demandeur: { id: number, prenom: string, nom: string };
  formateur: { id: number, prenom: string, nom: string };
}

const Sessions: React.FC = () => {
  const [sessions, setSessions] = useState<Seance[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeChat, setActiveChat] = useState<number | null>(null);
  const { user } = useAuth();

  const fetchSessions = async () => {
    try {
      const response = await api.get('/seances/my-sessions');
      setSessions(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleAction = async (id: number, action: string) => {
    try {
      await api.put(`/seances/${id}/${action}`);
      fetchSessions();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-700';
      case 'ACCEPTED': return 'bg-blue-100 text-blue-700';
      case 'COMPLETED': return 'bg-green-100 text-green-700';
      case 'REJECTED': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return (
    <Layout>
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Mes Sessions</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {sessions.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border text-center text-gray-400">
                <Clock className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p className="text-xl">Aucune session trouvée.</p>
                <p>Commencez par rechercher une compétence !</p>
              </div>
            ) : (
              sessions.map((s) => {
                const isFormateur = s.formateur.id === user?.id;
                const partner = isFormateur ? s.demandeur : s.formateur;

                return (
                  <div key={s.id} className={`bg-white p-6 rounded-2xl border transition shadow-sm hover:shadow-md ${activeChat === s.id ? 'ring-2 ring-blue-500 border-transparent' : ''}`}>
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(s.statut)}`}>
                            {s.statut}
                          </span>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-500 font-medium">
                            {new Date(s.dateSeance).toLocaleDateString()} à {s.heureDebut.substring(0, 5)}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {s.competence.nomCompetence} <span className="text-gray-400 font-normal">({s.duree} min)</span>
                        </h3>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <User className="w-4 h-4 text-blue-500" />
                            <span className="font-semibold">{isFormateur ? 'Apprenant :' : 'Formateur :'}</span> {partner.prenom} {partner.nom}
                          </div>
                          <div className="flex items-center gap-1.5">
                            {s.mode === 'ONLINE' ? <LinkIcon className="w-4 h-4 text-purple-500" /> : <MapPin className="w-4 h-4 text-green-500" />}
                            <span className="font-semibold">{s.mode === 'ONLINE' ? 'Lien :' : 'Lieu :'}</span> {s.lieuOuLien}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 self-end md:self-center">
                        {(s.statut === 'ACCEPTED' || s.statut === 'PENDING') && (
                          <button 
                            onClick={() => setActiveChat(activeChat === s.id ? null : s.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition ${activeChat === s.id ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                          >
                            <MessageSquare className="w-4 h-4" /> Chat
                          </button>
                        )}

                        {s.statut === 'PENDING' && isFormateur && (
                          <>
                            <button 
                              onClick={() => handleAction(s.id, 'accept')}
                              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition"
                            >
                              <CheckCircle className="w-4 h-4" /> Accepter
                            </button>
                            <button 
                              onClick={() => handleAction(s.id, 'reject')}
                              className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-xl font-bold hover:bg-red-200 transition"
                            >
                              <XCircle className="w-4 h-4" /> Refuser
                            </button>
                          </>
                        )}
                        {s.statut === 'ACCEPTED' && !isFormateur && (
                          <button 
                            onClick={() => handleAction(s.id, 'confirm')}
                            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
                          >
                            <CheckCircle className="w-4 h-4" /> Confirmer la fin
                          </button>
                        )}
                        {s.statut === 'COMPLETED' && (
                          <div className="flex items-center gap-2 text-green-600 font-bold">
                            <CheckCircle className="w-5 h-5" /> Terminée
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="lg:col-span-1">
            {activeChat ? (
              <div className="sticky top-24">
                <Chat 
                  contextId={activeChat} 
                  contextType="seance" 
                  recipientName={
                    sessions.find(s => s.id === activeChat)?.formateur.id === user?.id 
                      ? sessions.find(s => s.id === activeChat)?.demandeur.prenom + ' ' + sessions.find(s => s.id === activeChat)?.demandeur.nom
                      : sessions.find(s => s.id === activeChat)?.formateur.prenom + ' ' + sessions.find(s => s.id === activeChat)?.formateur.nom
                  } 
                />
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed rounded-3xl p-12 text-center text-gray-400 sticky top-24">
                <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Sélectionnez une session pour ouvrir le chat.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Sessions;
