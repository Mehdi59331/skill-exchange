import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    niveau: '',
    filiere: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    try {
      await api.post('/auth/signup', formData);
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || err.response?.data || 'Registration failed. Email might already be in use.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12">
      <div className="bg-white p-8 rounded-lg shadow-md w-[450px]">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Nom</label>
              <input type="text" name="nom" className="w-full p-2 border rounded" onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Prénom</label>
              <input type="text" name="prenom" className="w-full p-2 border rounded" onChange={handleChange} required />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input type="email" name="email" className="w-full p-2 border rounded" onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input type="password" name="password" className="w-full p-2 border rounded" onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Niveau</label>
            <input type="text" name="niveau" className="w-full p-2 border rounded" onChange={handleChange} required />
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Filière</label>
            <input type="text" name="filiere" className="w-full p-2 border rounded" onChange={handleChange} required />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition font-semibold">
            Create Account
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Already have an account? <span onClick={() => navigate('/login')} className="text-blue-600 cursor-pointer">Login</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
