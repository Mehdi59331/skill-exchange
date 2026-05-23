import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import api from '../api/client';
import { User, Award, Plus, Trash2, BookOpen } from 'lucide-react';

interface Competence {
  id: number;
  nomCompetence: string;
}

interface StudentCompetence {
  id: number;
  competence: Competence;
  type: 'PROPOSED' | 'REQUESTED';
  niveau: string;
}

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<any>(null);
  const [myCompetences, setMyCompetences] = useState<StudentCompetence[]>([]);
  const [allCompetences, setAllCompetences] = useState<Competence[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newSkill, setNewSkill] = useState({
    competenceId: '',
    type: 'PROPOSED',
    niveau: 'Beginner'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, myCompRes, allCompRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/students/my-competences'),
          api.get('/competences')
        ]);
        setProfile(profileRes.data);
        setMyCompetences(myCompRes.data);
        setAllCompetences(allCompRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        competence: { id: parseInt(newSkill.competenceId) },
        type: newSkill.type,
        niveau: newSkill.niveau
      };
      const response = await api.post('/students/competences', payload);
      setMyCompetences([...myCompetences, response.data]);
      setNewSkill({ ...newSkill, competenceId: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveSkill = async (id: number) => {
    try {
      await api.delete(`/students/competences/${id}`);
      setMyCompetences(myCompetences.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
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
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden mb-8">
          <div className="bg-blue-600 h-32"></div>
          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-12 mb-6">
              <div className="bg-white p-2 rounded-full shadow-lg">
                <div className="bg-gray-100 p-8 rounded-full">
                  <User className="text-gray-400 w-12 h-12" />
                </div>
              </div>
              <div className="bg-yellow-100 px-6 py-2 rounded-2xl flex items-center gap-2 border border-yellow-200">
                <Award className="text-yellow-600 w-5 h-5" />
                <span className="font-bold text-yellow-800">{profile?.soldeCredits} Credits</span>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800">{profile?.prenom} {profile?.nom}</h1>
            <p className="text-gray-500 text-lg mb-2">{profile?.filiere} • {profile?.niveau}</p>
            <p className="text-gray-400">{profile?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Skills Management */}
          <div className="space-y-8">
            <section className="bg-white p-6 rounded-2xl border shadow-sm">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Plus className="text-blue-600 w-5 h-5" />
                Add a Skill
              </h2>
              <form onSubmit={handleAddSkill} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Competence</label>
                  <select 
                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={newSkill.competenceId}
                    onChange={(e) => setNewSkill({...newSkill, competenceId: e.target.value})}
                    required
                  >
                    <option value="">Select a skill...</option>
                    {allCompetences.map(c => (
                      <option key={c.id} value={c.id}>{c.nomCompetence}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <select 
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newSkill.type}
                      onChange={(e) => setNewSkill({...newSkill, type: e.target.value as any})}
                    >
                      <option value="PROPOSED">I Offer</option>
                      <option value="REQUESTED">I Want</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">My Level</label>
                    <select 
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newSkill.niveau}
                      onChange={(e) => setNewSkill({...newSkill, niveau: e.target.value})}
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Expert">Expert</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition">
                  Add to Profile
                </button>
              </form>
            </section>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookOpen className="text-green-600 w-5 h-5" />
              My Skills
            </h2>
            
            {myCompetences.length === 0 ? (
              <p className="text-gray-400 italic bg-white p-8 rounded-2xl border border-dashed text-center">
                You haven't added any skills yet.
              </p>
            ) : (
              <div className="space-y-4">
                {myCompetences.map(c => (
                  <div key={c.id} className="bg-white p-4 rounded-xl border shadow-sm flex justify-between items-center group">
                    <div>
                      <p className="font-bold text-gray-800">{c.competence.nomCompetence}</p>
                      <div className="flex gap-2 mt-1">
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${c.type === 'PROPOSED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                          {c.type === 'PROPOSED' ? 'Offering' : 'Seeking'}
                        </span>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {c.niveau}
                        </span>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleRemoveSkill(c.id)}
                      className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
