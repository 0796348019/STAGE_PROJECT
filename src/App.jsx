import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';

function App() {
  // CRUD State: This data is shared across the app
  const [stages, setStages] = useState([
    { id: 1, name: 'Initial Research', status: 'Completed' },
    { id: 2, name: 'UI Design Phase', status: 'In Progress' },
    { id: 3, name: 'Backend Integration', status: 'Pending' },
    { id: 4, name: 'Database Connection',status: 'Active'}
  ]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            {/* Landing Page with the Side-by-Side Black Container */}
            <Route path="/" element={<Home />} />
            <Route path='/contact' element={<Contact />} />

            {/* Authentication Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Dashboard / CRUD Page */}
            <Route 
              path="/dashboard" 
              element={<Dashboard stages={stages} setStages={setStages} />} 
            />

            {/* Fallback Route */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center py-20">
                <h1 className="text-6xl font-black text-black">404</h1>
                <p className="text-orange-500 font-bold">PAGE NOT FOUND</p>
              </div>
            } />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;
