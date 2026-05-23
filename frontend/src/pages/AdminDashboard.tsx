import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/client';
import { 
  Users, BookOpen, AlertCircle, TrendingUp, CheckCircle, Trash2, 
  ShieldCheck, MessageSquare, Edit3, Coins, XCircle, Send
} from 'lucide-react';
import Chat from '../components/Chat';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'skills' | 'missions' | 'support' | 'messages'>('stats');
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [competences, setCompetences] = useState<any[]>([]);
  const [reclamations, setReclamations] = useState<any[]>([]);
  const [seances, setSeances] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [newComp, setNewComp] = useState({ nomCompetence: '', categorie: '', description: '' });
  const [editingComp, setEditingComp] = useState<any>(null);
  const [replyText, setReplyText] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [selectedSeance, setSelectedSeance] = useState<any>(null);
  const [msgText, setMsgText] = useState('');
  const [msgRecipientId, setMsgRecipientId] = useState<number | null>(null);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, studentsRes, compRes, recRes, seanceRes, msgRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/students'),
        api.get('/competences'),
        api.get('/admin/reclamations'),
        api.get('/admin/seances'),
        api.get('/admin/messages/sent')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setStudents(studentsRes.data);
      setCompetences(compRes.data);
      setReclamations(recRes.data);
      setSeances(seanceRes.data);
      setMessages(msgRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handlers
  const handleAddCompetence = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/competences', newComp);
      setNewComp({ nomCompetence: '', categorie: '', description: '' });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleUpdateCompetence = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/admin/competences/${editingComp.id}`, editingComp);
      setEditingComp(null);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDeleteCompetence = async (id: number) => {
    if (!window.confirm('Supprimer cette compétence ?')) return;
    try {
      await api.delete(`/admin/competences/${id}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleUpdateUserStatus = async (id: number, current: string) => {
    const newStatus = current === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await api.put(`/admin/users/${id}/statut?statut=${newStatus}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleUpdateCredits = async (id: number, current: number) => {
    const newCredits = prompt('Entrez le nouveau solde de crédits :', current.toString());
    if (newCredits === null) return;
    try {
      await api.put(`/admin/students/${id}/credits?credits=${newCredits}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleVerifyMission = async (id: number, status: string) => {
    try {
      await api.put(`/admin/seances/${id}/statut?statut=${status}`);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleReplyToTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/admin/reclamations/${selectedTicket.id}/reply`, replyText, {
        headers: { 'Content-Type': 'text/plain' }
      });
      setReplyText('');
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/admin/messages/send?recipientId=${msgRecipientId}`, msgText, {
        headers: { 'Content-Type': 'text/plain' }
      });
      setMsgText('');
      fetchData();
    } catch (err) { console.error(err); }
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-blue-600 w-10 h-10" />
            <h1 className="text-3xl font-bold text-gray-800">Console Admin</h1>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-xl overflow-x-auto">
            {(['stats', 'users', 'skills', 'missions', 'support', 'messages'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize whitespace-nowrap transition ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {tab === 'stats' ? 'Tableau de bord' : tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4">
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <Users className="text-blue-600 w-8 h-8 mb-2" />
              <p className="text-gray-500 text-sm font-semibold uppercase">Utilisateurs</p>
              <p className="text-3xl font-bold">{stats?.totalUsers}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <BookOpen className="text-green-600 w-8 h-8 mb-2" />
              <p className="text-gray-500 text-sm font-semibold uppercase">Compétences</p>
              <p className="text-3xl font-bold">{stats?.totalCompetences}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <AlertCircle className="text-red-600 w-8 h-8 mb-2" />
              <p className="text-gray-500 text-sm font-semibold uppercase">Tickets en attente</p>
              <p className="text-3xl font-bold">{stats?.pendingReclamations}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <TrendingUp className="text-purple-600 w-8 h-8 mb-2" />
              <p className="text-gray-500 text-sm font-semibold uppercase">Sessions totales</p>
              <p className="text-3xl font-bold">{stats?.totalSeances}</p>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <section className="bg-white rounded-2xl border shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4">
            <div className="p-6 border-b bg-gray-50">
              <h2 className="text-xl font-bold">Gestion des Utilisateurs</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-6 py-3">Nom</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Rôle</th>
                    <th className="px-6 py-3">Crédits</th>
                    <th className="px-6 py-3">Statut</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {users.map(u => {
                    const student = students.find(s => s.id === u.id);
                    return (
                      <tr key={u.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 font-medium">{u.prenom} {u.nom}</td>
                        <td className="px-6 py-4 text-gray-500">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-xs font-bold ${u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {student ? (
                            <button 
                              onClick={() => handleUpdateCredits(u.id, student.soldeCredits)}
                              className="flex items-center gap-1 font-bold text-amber-600 hover:underline"
                            >
                              <Coins className="w-4 h-4" /> {student.soldeCredits}
                            </button>
                          ) : '-'}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`flex items-center gap-1.5 text-sm font-bold ${u.statut === 'ACTIVE' ? 'text-green-600' : 'text-red-600'}`}>
                            <div className={`w-2 h-2 rounded-full ${u.statut === 'ACTIVE' ? 'bg-green-600' : 'bg-red-600'}`}></div>
                            {u.statut}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleUpdateUserStatus(u.id, u.statut)}
                              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title={u.statut === 'ACTIVE' ? 'Désactiver' : 'Activer'}
                            >
                              {u.statut === 'ACTIVE' ? <XCircle className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                            </button>
                            <button 
                              onClick={() => { setMsgRecipientId(u.id); setActiveTab('messages'); }}
                              className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Envoyer un message"
                            >
                              <MessageSquare className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="lg:col-span-2">
              <section className="bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
                  <h2 className="text-xl font-bold">Compétences Existantes</h2>
                  <span className="text-sm text-gray-500 font-medium">{competences.length} au total</span>
                </div>
                <div className="divide-y max-h-[600px] overflow-y-auto">
                  {competences.map(c => (
                    <div key={c.id} className="p-6 hover:bg-gray-50 transition flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{c.nomCompetence}</h4>
                        <p className="text-xs text-blue-600 uppercase font-bold tracking-widest mb-2">{c.categorie}</p>
                        <p className="text-sm text-gray-500 line-clamp-2">{c.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setEditingComp(c)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        >
                          <Edit3 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteCompetence(c.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            <div className="space-y-6">
              <section className="bg-white p-6 rounded-2xl border shadow-sm">
                <h2 className="text-xl font-bold mb-6">{editingComp ? 'Modifier' : 'Ajouter'} une Compétence</h2>
                <form onSubmit={editingComp ? handleUpdateCompetence : handleAddCompetence} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Nom</label>
                    <input 
                      type="text" className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={editingComp ? editingComp.nomCompetence : newComp.nomCompetence}
                      onChange={e => editingComp ? setEditingComp({...editingComp, nomCompetence: e.target.value}) : setNewComp({...newComp, nomCompetence: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Catégorie</label>
                    <input 
                      type="text" className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={editingComp ? editingComp.categorie : newComp.categorie}
                      onChange={e => editingComp ? setEditingComp({...editingComp, categorie: e.target.value}) : setNewComp({...newComp, categorie: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Description</label>
                    <textarea 
                      className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                      value={editingComp ? editingComp.description : newComp.description}
                      onChange={e => editingComp ? setEditingComp({...editingComp, description: e.target.value}) : setNewComp({...newComp, description: e.target.value})}
                      required
                    ></textarea>
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition">
                      {editingComp ? 'Mettre à jour' : 'Créer'}
                    </button>
                    {editingComp && (
                      <button 
                        type="button" onClick={() => setEditingComp(null)}
                        className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition"
                      >
                        Annuler
                      </button>
                    )}
                  </div>
                </form>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'missions' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">
            <section className="lg:col-span-2 bg-white rounded-2xl border shadow-sm overflow-hidden">
              <div className="p-6 border-b bg-gray-50">
                <h2 className="text-xl font-bold">Missions & Sessions</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-6 py-3">Session</th>
                      <th className="px-6 py-3">Participants</th>
                      <th className="px-6 py-3">Statut</th>
                      <th className="px-6 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {seances.map(s => (
                      <tr key={s.id} className={`hover:bg-gray-50 transition cursor-pointer ${selectedSeance?.id === s.id ? 'bg-blue-50' : ''}`} onClick={() => setSelectedSeance(s)}>
                        <td className="px-6 py-4">
                          <p className="font-bold">{s.competence.nomCompetence}</p>
                          <p className="text-[10px] text-gray-400 uppercase">{s.mode} • {s.duree}min</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm"><span className="text-gray-400">Host:</span> {s.formateur.email}</p>
                          <p className="text-sm"><span className="text-gray-400">Guest:</span> {s.demandeur.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${
                            s.statut === 'COMPLETED' ? 'bg-green-100 text-green-700' : 
                            s.statut === 'CANCELLED' ? 'bg-red-100 text-red-700' : 
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {s.statut}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button onClick={(e) => { e.stopPropagation(); handleVerifyMission(s.id, 'COMPLETED'); }} className="p-1 text-green-600 hover:bg-green-50 rounded"><CheckCircle className="w-5 h-5" /></button>
                            <button onClick={(e) => { e.stopPropagation(); handleVerifyMission(s.id, 'CANCELLED'); }} className="p-1 text-red-600 hover:bg-red-50 rounded"><XCircle className="w-5 h-5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <div className="lg:col-span-1">
              {selectedSeance ? (
                <Chat contextId={selectedSeance.id} contextType="seance" recipientName={`Discussion: ${selectedSeance.competence.nomCompetence}`} />
              ) : (
                <div className="bg-gray-50 border-2 border-dashed rounded-3xl p-12 text-center text-gray-400">Sélectionnez une mission pour voir le chat</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'support' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4">
            <section className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              <div className="p-6 border-b bg-gray-50">
                <h2 className="text-xl font-bold">Tickets de Support</h2>
              </div>
              <div className="divide-y max-h-[600px] overflow-y-auto">
                {reclamations.map(r => (
                  <div 
                    key={r.id} 
                    onClick={() => setSelectedTicket(r)}
                    className={`p-6 cursor-pointer transition ${selectedTicket?.id === r.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold">{r.sujet}</h4>
                      <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${r.statut === 'RESOLVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {r.statut}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-1">{r.description}</p>
                    <p className="text-xs text-blue-600 mt-2 font-medium">{r.student.email} • {new Date(r.dateReclamation).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              {selectedTicket ? (
                <>
                  <div className="bg-white rounded-2xl border shadow-sm p-6">
                    <h3 className="text-2xl font-bold mb-2 text-gray-800">{selectedTicket.sujet}</h3>
                    <div className="bg-gray-50 p-4 rounded-xl border mb-4">
                      <p className="text-gray-700 whitespace-pre-wrap">{selectedTicket.description}</p>
                    </div>
                    {selectedTicket.statut === 'PENDING' && (
                      <form onSubmit={handleReplyToTicket} className="flex gap-2">
                        <input 
                          className="flex-1 p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Réponse rapide..."
                          value={replyText}
                          onChange={e => setReplyText(e.target.value)}
                          required
                        />
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition">
                          Résoudre
                        </button>
                      </form>
                    )}
                  </div>
                  <Chat contextId={selectedTicket.id} contextType="reclamation" recipientName={`Chat Support: ${selectedTicket.student.prenom}`} />
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 border-2 border-dashed rounded-3xl p-12">
                  <AlertCircle className="w-16 h-16 mb-4 opacity-20" />
                  <p className="font-medium">Sélectionnez un ticket pour voir les détails et chatter</p>
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4">
            <section className="bg-white p-6 rounded-2xl border shadow-sm">
              <h2 className="text-xl font-bold mb-6">Envoyer un Message Direct</h2>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Destinataire</label>
                  <select 
                    className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={msgRecipientId || ''}
                    onChange={e => setMsgRecipientId(Number(e.target.value))}
                    required
                  >
                    <option value="">Sélectionnez un utilisateur...</option>
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.prenom} {u.nom} ({u.email})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase mb-1 block">Contenu</label>
                  <textarea 
                    className="w-full p-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 min-h-[150px]"
                    placeholder="Votre message..."
                    value={msgText}
                    onChange={e => setMsgText(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" /> Envoyer le Message
                </button>
              </form>
            </section>

            <section className="bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 border-b bg-gray-50">
                <h2 className="text-xl font-bold">Historique des messages envoyés</h2>
              </div>
              <div className="divide-y max-h-[500px] overflow-y-auto">
                {messages.map(m => (
                  <div key={m.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm font-bold text-blue-600">À : {m.recipient.email}</p>
                      <p className="text-[10px] text-gray-400">{new Date(m.sentAt).toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{m.content}</p>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div className="p-12 text-center text-gray-400">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Aucun message envoyé pour le moment</p>
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;
