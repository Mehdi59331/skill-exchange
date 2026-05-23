import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/client';
import { Search as SearchIcon, User, Star, BookOpen } from 'lucide-react';

interface Competence {
  id: number;
  nomCompetence: string;
  categorie: string;
  description: string;
}

interface StudentCompetence {
  id: number;
  student: {
    id: number;
    nom: string;
    prenom: string;
    filiere: string;
    niveau: string;
  };
  niveau: string;
  type: string;
}

const Search: React.FC = () => {
  const [query, setQuery] = useState('');
  const [competences, setCompetences] = useState<Competence[]>([]);
  const [selectedCompetence, setSelectedCompetence] = useState<Competence | null>(null);
  const [tutors, setTutors] = useState<StudentCompetence[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompetences = async () => {
      try {
        const response = await api.get('/competences');
        setCompetences(response.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCompetences();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.get(`/competences/search?query=${query}`);
      setCompetences(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTutors = async (competenceId: number) => {
    setLoading(true);
    try {
      const response = await api.get(`/competences/${competenceId}/students?type=PROPOSED`);
      setTutors(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Find a Tutor</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input 
              type="text" 
              placeholder="Search for a skill (e.g. Java, English, Math)..."
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-100 rounded-2xl shadow-sm focus:border-blue-500 focus:outline-none transition text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Competence List */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              Categories
            </h2>
            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              {competences.length === 0 ? (
                <p className="p-6 text-gray-400 italic">No skills found.</p>
              ) : (
                competences.map((comp) => (
                  <button
                    key={comp.id}
                    onClick={() => {
                      setSelectedCompetence(comp);
                      fetchTutors(comp.id);
                    }}
                    className={`w-full text-left p-4 hover:bg-blue-50 transition border-b last:border-0 ${selectedCompetence?.id === comp.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
                  >
                    <p className="font-bold text-gray-800">{comp.nomCompetence}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{comp.categorie}</p>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Tutors List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-green-600" />
              Available Tutors {selectedCompetence && `for ${selectedCompetence.nomCompetence}`}
            </h2>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : !selectedCompetence ? (
              <div className="bg-white p-12 rounded-2xl border border-dashed text-center text-gray-400">
                Select a skill from the list to see available tutors.
              </div>
            ) : tutors.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border text-center text-gray-400">
                No students are currently offering this skill.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tutors.map((t) => (
                  <div key={t.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-3 rounded-full">
                          <User className="text-blue-600 w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg">{t.student.prenom} {t.student.nom}</h4>
                          <p className="text-sm text-gray-500">{t.student.filiere} - {t.student.niveau}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                        <Star className="text-yellow-500 w-4 h-4 fill-current" />
                        <span className="text-sm font-bold text-yellow-700">4.8</span>
                      </div>
                    </div>
                    <div className="mb-6">
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                        Level: {t.niveau}
                      </span>
                    </div>
                    <button 
                      className="w-full py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
                      onClick={() => navigate(`/book/${selectedCompetence.id}/${t.student.id}`)}
                    >
                      Book a Session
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

export default Search;
