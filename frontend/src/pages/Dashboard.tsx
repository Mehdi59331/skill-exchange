import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { LayoutDashboard, Users, BookOpen, Clock, Award, MessageSquare } from 'lucide-react';
import Layout from '../components/Layout';

interface StudentProfile {
  nom: string;
  prenom: string;
  soldeCredits: number;
  niveau: string;
  filiere: string;
}

const Dashboard: React.FC = () => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, messagesRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/messages/global')
        ]);
        setProfile(profileRes.data);
        setMessages(messagesRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <Layout>
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
              Bonjour, <span className="text-blue-600">{profile?.prenom}</span> 👋
            </h1>
            <p className="text-gray-500 font-medium text-lg">{profile?.filiere} • {profile?.niveau}</p>
          </div>
          <div className="bg-white p-5 rounded-3xl shadow-xl shadow-blue-50 border border-blue-50 flex items-center gap-5 min-w-[200px]">
            <div className="bg-blue-600 p-4 rounded-2xl shadow-lg shadow-blue-200">
              <Award className="text-white w-7 h-7" />
            </div>
            <div>
              <p className="text-[10px] text-blue-600 uppercase font-bold tracking-widest mb-1">Votre Solde</p>
              <p className="text-3xl font-black text-gray-800">{profile?.soldeCredits} <span className="text-sm font-bold text-gray-400">Crédits</span></p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div 
            onClick={() => navigate('/profile')}
            className="group bg-white p-8 rounded-3xl shadow-sm border hover:shadow-2xl hover:shadow-blue-100 hover:border-blue-200 transition-all duration-300 cursor-pointer"
          >
            <div className="bg-blue-50 p-4 rounded-2xl w-fit mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all">
              <BookOpen className="text-blue-600 w-8 h-8 group-hover:text-white" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">Mes Compétences</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Gérez les matières que vous maîtrisez ou que vous souhaitez apprendre.</p>
          </div>
          <div 
            onClick={() => navigate('/search')}
            className="group bg-white p-8 rounded-3xl shadow-sm border hover:shadow-2xl hover:shadow-green-100 hover:border-green-200 transition-all duration-300 cursor-pointer"
          >
            <div className="bg-green-50 p-4 rounded-2xl w-fit mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all">
              <Users className="text-green-600 w-8 h-8 group-hover:text-white" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">Trouver un Tuteur</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Recherchez des étudiants talentueux et réservez une session d'échange.</p>
          </div>
          <div 
            onClick={() => navigate('/sessions')}
            className="group bg-white p-8 rounded-3xl shadow-sm border hover:shadow-2xl hover:shadow-purple-100 hover:border-purple-200 transition-all duration-300 cursor-pointer"
          >
            <div className="bg-purple-50 p-4 rounded-2xl w-fit mb-6 group-hover:bg-purple-600 group-hover:scale-110 transition-all">
              <Clock className="text-purple-600 w-8 h-8 group-hover:text-white" />
            </div>
            <h3 className="font-bold text-xl text-gray-800 mb-2">Mes Sessions</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Consultez vos rendez-vous programmés et vos historiques d'échanges.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <section className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-800">Activité Récente</h2>
              <button className="text-blue-600 font-bold text-xs hover:underline uppercase tracking-widest">Voir tout</button>
            </div>
            <div className="text-gray-400 text-center py-16 italic bg-gray-50 rounded-2xl border-2 border-dashed">
              Aucune activité récente pour le moment.
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                <MessageSquare className="text-blue-600 w-6 h-6" />
                Messages Admin
              </h2>
              {messages.length > 0 && <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold">{messages.length}</span>}
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {messages.length === 0 ? (
                <div className="text-gray-400 text-center py-16 italic bg-gray-50 rounded-2xl border-2 border-dashed">
                  Aucun message de l'administration.
                </div>
              ) : (
                messages.map(m => (
                  <div key={m.id} className={`p-5 rounded-2xl transition-all ${m.read ? 'bg-gray-50 opacity-80' : 'bg-blue-50 ring-1 ring-blue-100 shadow-lg shadow-blue-50'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-tighter">Administrateur</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold">{new Date(m.sentAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed font-medium">{m.content}</p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
