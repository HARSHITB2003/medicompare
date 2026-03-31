import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Pill, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleHomeClick = () => {
    if (window.location.pathname === '/') {
      window.location.reload();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-4 flex items-center justify-between">
        <Link to="/" onClick={handleHomeClick} className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-medical-teal to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-medical-teal/20">
            <Pill className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white dark:from-white light:from-gray-900 to-gray-400 bg-clip-text text-transparent transition-colors">
            MediCompare
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 dark:text-white light:text-gray-900">
          <Link to="/" onClick={handleHomeClick} className="hover:text-medical-teal transition-colors">Home</Link>
          <Link to="/dashboard" className="hover:text-medical-teal transition-colors">Savings Dashboard</Link>
          <Link to="/about" className="hover:text-medical-teal transition-colors">About</Link>
          <button 
            onClick={toggleTheme}
            className="p-2 glass-button !p-2 !rounded-lg hover:bg-medical-teal/10"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-gray-900" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
           <button 
            onClick={toggleTheme}
            className="p-2 glass-button !p-2 !rounded-lg"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-gray-900" />}
          </button>
          <button onClick={toggleMenu} className="dark:text-white light:text-gray-900">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="md:hidden fixed inset-0 z-40 bg-medical-deep dark:bg-medical-deep light:bg-gray-50 backdrop-blur-2xl flex flex-col items-center justify-center space-y-8 text-2xl dark:text-white light:text-gray-900"
          >
            <button onClick={toggleMenu} className="absolute top-8 right-8 dark:text-white light:text-gray-900">
              <X className="w-8 h-8" />
            </button>
            <Link to="/" onClick={() => { toggleMenu(); handleHomeClick(); }} className="hover:text-medical-teal transition-colors">Home</Link>
            <Link to="/dashboard" onClick={toggleMenu} className="hover:text-medical-teal transition-colors">Savings Dashboard</Link>
            <Link to="/about" onClick={toggleMenu} className="hover:text-medical-teal transition-colors">About</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
