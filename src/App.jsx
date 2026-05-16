import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Horarios from './pages/Horarios';
import NossaFamilia from './pages/NossaFamilia';
import SobreNos from './pages/SobreNos';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-inter bg-brand-black text-white overflow-hidden relative selection:bg-brand-yellow selection:text-black">
        {/* Navbar is persistent across all routes */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/horarios" element={<Horarios />} />
            <Route path="/nossa-familia" element={<NossaFamilia />} />
            <Route path="/sobre-nos" element={<SobreNos />} />
          </Routes>
        </main>

        {/* Persistent Footer */}
        <footer className="py-8 bg-black text-center border-t border-white/5 z-10 relative">
          <p className="text-gray-600 text-sm font-medium">
            &copy; {new Date().getFullYear()} Dojo Maekawa JJ Registro - Sensei Murilo Maekawa. <br className="md:hidden" />Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
