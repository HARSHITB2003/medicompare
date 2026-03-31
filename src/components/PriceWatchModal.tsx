import React, { useState } from 'react';
import { Bell, Mail, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PriceWatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  medicineName?: string;
}

const PriceWatchModal: React.FC<PriceWatchModalProps> = ({ isOpen, onClose, medicineName }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setEmail('');
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-medical-deep/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="glass-panel max-w-md w-full p-8 rounded-3xl relative z-10"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white">
              <X size={24} />
            </button>

            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 bg-medical-teal/20 rounded-xl">
                <Bell className="text-medical-teal" />
              </div>
              <h2 className="text-2xl font-bold">Watch Price</h2>
            </div>

            {!submitted ? (
              <>
                <p className="text-gray-400 mb-8">
                  Enter your email and we'll notify you when the price for <span className="text-white font-bold">{medicineName || 'this medicine'}</span> drops below the current lowest price.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full glass-input !pl-12 !py-4 border-white/10"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="glass-button w-full !bg-medical-teal !text-white font-bold py-4 hover:shadow-lg hover:shadow-medical-teal/20"
                  >
                    Set Alert
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full mx-auto flex items-center justify-center mb-6">
                  <Bell className="animate-bounce" />
                </div>
                <h3 className="text-xl font-bold mb-2">Alert Set!</h3>
                <p className="text-gray-400">We'll let you know when the price drops.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PriceWatchModal;
