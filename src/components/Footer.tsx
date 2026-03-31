import React from 'react';
import { Pill } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 px-6 py-12 glass-panel border-t-0 rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <Pill className="text-medical-teal w-8 h-8" />
            <span className="text-2xl font-bold tracking-tight">MediCompare</span>
          </div>
          <p className="text-gray-400 max-w-sm">
            Helping the UK find affordable medicines through modern technology and transparency.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-medical-teal transition-colors">Home</a></li>
            <li><a href="/dashboard" className="hover:text-medical-teal transition-colors">Savings Dashboard</a></li>
            <li><a href="/about" className="hover:text-medical-teal transition-colors">About Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-medical-teal transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-medical-teal transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-medical-teal transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        © 2026 MediCompare. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
