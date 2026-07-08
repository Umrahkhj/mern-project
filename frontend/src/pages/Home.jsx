import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          EduPortal
        </h1>
        <div className="space-x-4">
          <button 
            onClick={() => navigate("/login")} 
            className="px-6 py-2 border border-white/20 rounded-full hover:bg-white/10 transition"
          >
            Login
          </button>
          <button 
            onClick={() => navigate("/register")} 
            className="px-6 py-2 bg-blue-600 rounded-full font-semibold hover:bg-blue-500 transition shadow-[0_0_15px_rgba(37,99,235,0.5)]"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center mt-20 px-4">
        <span className="px-4 py-1 mb-4 text-sm font-medium bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30">
          Academic Project Management System
        </span>
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
          Manage Projects <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">with Ease & Style</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mb-10">
          A premium platform for students and teachers to collaborate, submit assignments, and track progress in real-time.
        </p>
        <button 
          onClick={() => navigate("/register")} 
          className="px-10 py-4 bg-white text-slate-900 font-bold rounded-2xl text-lg hover:scale-105 transition shadow-xl"
        >
          Start Your Journey
        </button>
      </header>

      {/* Features Grid */}
      <section className="py-24 px-10 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { title: "Smart Submissions", desc: "Upload and manage projects securely." },
          { title: "Real-time Feedback", desc: "Teachers review projects instantly." },
          { title: "Pro Dashboard", desc: "Track performance with deep analytics." }
        ].map((item, index) => (
          <div key={index} className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl hover:border-blue-500/50 transition">
            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
            <p className="text-slate-400">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="text-center py-10 border-t border-white/10 text-slate-500">
        <p>© 2026 EduPortal. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default Home;