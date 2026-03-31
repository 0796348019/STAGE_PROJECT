import React from 'react';
import Hala from '../assets/hala.jpg';

function Home() {
  return ( 
    <div className="bg-[url('.assets/new r.jpg')] bg-cover bg-center min-h-screen">
  {


    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] bg-gray-100 p-4">
      {/* Main Container - Both sides use bg-black */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl">
        
        {/* Left Side: Welcome Text */}
        <div className="flex-1 p-12 flex flex-col justify-center bg-black text-white">
          <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight">
            Welcome to <br />
            <span className="text-orange-500">Internship</span> <br />
            at Hanga
          </h1>
          <p className="mt-4 text-gray-400 text-lg">
            Start your professional journey with our expert-led stages.
          </p>
          <button className="w-48 mt-8 bg-orange-500 text-white font-bold py-4 rounded-full hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20">
            START NOW
          </button>
        </div>

        {/* Right Side Section: Background remains black */}
        <div className="flex-1 p-6 md:p-10 bg-black flex items-center justify-center">
          
          {/* Floating Form Card: Now White */}
          <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-bold text-black mb-6">Create Account</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Full Name</label>
                <input type="text" placeholder="John Doe" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 text-black rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Email Address</label>
                <input type="email" placeholder="name@company.com" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 text-black rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1 ml-1">Password</label>
                <input type="password" placeholder="••••••••" 
                  className="w-full p-3 bg-gray-50 border border-gray-200 text-black rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" />
              </div>
              
              <button className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-900 transition mt-4 shadow-lg">
                REGISTER NOW
              </button>
            </form>
            <p className="text-center mt-4 text-sm text-gray-500">
              By joining, you agree to our <span className="text-orange-500 cursor-pointer font-medium">Terms</span>.
            </p>
          </div>

        </div>
      </div>
    </div>
  }
  </div>
  );
}

export default Home;
