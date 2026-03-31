import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Logic for authentication would go here
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-gray-100 px-4">
      {/* Container with Black and White split or solid style */}
      <div className="w-full max-w-md bg-black rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Top Accent Bar */}
        <div className="h-2 bg-orange-500 w-full"></div>

        <div className="p-10">
          <h2 className="text-4xl font-black text-white text-center mb-2 uppercase tracking-tighter">
            Login
          </h2>
          <p className="text-gray-400 text-center mb-8 text-sm">
            Welcome back to the <span className="text-orange-500 font-bold">Hanga</span> Internship portal.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="intern@hanga.rw" 
                className="w-full p-4 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" 
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full p-4 bg-zinc-900 border border-zinc-800 text-white rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" 
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-orange-500 text-white font-black py-4 rounded-xl hover:bg-orange-600 transition transform active:scale-95 shadow-lg shadow-orange-500/20 uppercase"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-zinc-800 text-center">
            <p className="text-gray-500 text-sm">
              New to the program?{' '}
              <Link to="/register" className="text-orange-500 font-bold hover:underline">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
