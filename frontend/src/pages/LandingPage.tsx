import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Award, Shield } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BookOpen className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-gray-800">Skill Exchange</span>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2 text-gray-600 hover:text-blue-600 font-medium"
          >
            Login
          </button>
          <button 
            onClick={() => navigate('/register')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-20 text-center">
        <h1 className="text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Learn from Peers, <br />
          <span className="text-blue-600">Share your Skills.</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          The collaborative platform for students. Exchange 1 hour of your time to learn something new. No money involved, just knowledge.
        </p>
        <div className="flex justify-center gap-6">
          <button 
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-blue-600 text-white rounded-xl text-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            Get Started for Free
          </button>
          <button className="px-8 py-4 border-2 border-gray-200 text-gray-600 rounded-xl text-lg font-bold hover:border-blue-600 hover:text-blue-600 transition">
            See how it works
          </button>
        </div>
      </main>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-8">
            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="text-blue-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Student Community</h3>
            <p className="text-gray-600">Connect with students from all departments and levels.</p>
          </div>
          <div className="p-8">
            <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Award className="text-green-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Credit System</h3>
            <p className="text-gray-600">1 hour given = 1 credit earned. Fair and simple exchange.</p>
          </div>
          <div className="p-8">
            <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="text-purple-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Verified Skills</h3>
            <p className="text-gray-600">Ratings and reviews from real peer interactions.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 text-center text-gray-400">
        <p>© 2026 Skill Exchange Platform. Built for students.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
