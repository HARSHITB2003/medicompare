import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import MetaTags from './components/MetaTags';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <HelmetProvider>
        <Router>
          <div className="min-h-screen selection:bg-medical-teal selection:text-white transition-colors duration-300">
            <MetaTags />
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/about" element={
                  <div className="pt-32 px-6 max-w-4xl mx-auto min-h-screen text-center">
                    <h1 className="text-4xl font-bold mb-8">About MediCompare</h1>
                    <p className="text-xl text-gray-400 leading-relaxed">
                      MediCompare is dedicated to making healthcare more accessible by providing transparent pricing for medicines across the UK.
                      Our platform uses advanced AI to help you find the best value for your prescriptions.
                    </p>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </HelmetProvider>
    </ThemeProvider>
  );
}

export default App;
