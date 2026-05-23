import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/client';
import { Calendar, Clock, MapPin, Link as LinkIcon, Send } from 'lucide-react';

const BookSession: React.FC = () => {
  const { competenceId, tutorId } = useParams();
  const navigate = useNavigate();
  
  const [competence, setCompetence] = useState<any>(null);
  const [tutor, setTutor] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    dateSeance: '',
    heureDebut: '',
    duree: 60,
    mode: 'ONLINE',
    lieuOuLien: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [compRes, tutorRes] = await Promise.all([
          api.get(`/competences`), // Search in all for now
          api.get(`/students/${tutorId}`)
        ]);
        const comp = compRes.data.find((c: any) => c.id === parseInt(competenceId!));
        setCompetence(comp);
        setTutor(tutorRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [competenceId, tutorId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/seances', {
        ...formData,
        competenceId: parseInt(competenceId!),
        formateurId: parseInt(tutorId!)
      });
      navigate('/sessions');
    } catch (err: any) {
      alert(err.response?.data || 'Booking failed. Check your credits.');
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
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="text-blue-600 font-medium hover:underline mb-4 inline-block"
          >
            ← Back to Search
          </button>
          <h1 className="text-3xl font-bold">Book a Session</h1>
          <p className="text-gray-500">Learning {competence?.nomCompetence} with {tutor?.prenom} {tutor?.nom}</p>
        </div>

        <div className="bg-white rounded-3xl border shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" /> Date
                </label>
                <input 
                  type="date" 
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.dateSeance}
                  onChange={e => setFormData({...formData, dateSeance: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  <Clock className="w-4 h-4 inline mr-1" /> Start Time
                </label>
                <input 
                  type="time" 
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.heureDebut}
                  onChange={e => setFormData({...formData, heureDebut: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Duration (minutes)
                </label>
                <select 
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.duree}
                  onChange={e => setFormData({...formData, duree: parseInt(e.target.value)})}
                >
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes (1 credit)</option>
                  <option value={90}>90 minutes</option>
                  <option value={120}>120 minutes (2 credits)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Mode
                </label>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, mode: 'ONLINE'})}
                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition ${formData.mode === 'ONLINE' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-100 text-gray-400'}`}
                  >
                    Online
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, mode: 'IN_PERSON'})}
                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition ${formData.mode === 'IN_PERSON' ? 'border-green-600 bg-green-50 text-green-600' : 'border-gray-100 text-gray-400'}`}
                  >
                    In Person
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {formData.mode === 'ONLINE' ? <><LinkIcon className="w-4 h-4 inline mr-1" /> Meeting Link</> : <><MapPin className="w-4 h-4 inline mr-1" /> Meeting Location</>}
              </label>
              <input 
                type="text" 
                placeholder={formData.mode === 'ONLINE' ? "https://zoom.us/j/..." : "Library, Room 204..."}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.lieuOuLien}
                onChange={e => setFormData({...formData, lieuOuLien: e.target.value})}
                required
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-2xl text-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" /> Send Request
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 italic">
                Credits will be temporarily blocked until the tutor accepts or rejects.
              </p>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default BookSession;
