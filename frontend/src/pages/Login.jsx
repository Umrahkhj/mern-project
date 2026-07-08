import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:8000/api/login', formData);
      
      // Data store karna
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('id', data.id);
      
      toast.success("Welcome back!");
      
      // Redirect based on role
      setTimeout(() => {
        data.role === 'Student' ? navigate('/studentdashboard') : navigate('/teacherdashboard');
      }, 1000);
      
    } catch (err) {
      toast.error("Invalid credentials, please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-700 via-indigo-800 to-purple-900 p-6">
      
      {/* Login Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl">
        <h2 className="text-4xl font-extrabold text-white text-center mb-2">Welcome Back</h2>
        <p className="text-blue-200 text-center mb-8">Login to your EduPortal account</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-sm font-medium text-blue-100 ml-1">Email</label>
            <input 
              className="w-full p-4 mt-1 bg-white/5 border border-white/10 rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-400 outline-none transition" 
              type="email" 
              placeholder="example@mail.com" 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>

          <div>
            <label className="text-sm font-medium text-blue-100 ml-1">Password</label>
            <input 
              className="w-full p-4 mt-1 bg-white/5 border border-white/10 rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-400 outline-none transition" 
              type="password" 
              placeholder="••••••••" 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>

          <button 
            className="w-full py-4 mt-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all"
          >
            Login
          </button>
        </form>

        <p className="text-blue-200 text-center mt-6 text-sm">
          Don't have an account? 
          <span className="text-white font-bold cursor-pointer ml-1 underline" onClick={() => navigate('/register')}>Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;