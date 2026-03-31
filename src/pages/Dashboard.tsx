import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PoundSterling, Search, Heart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', savings: 12 },
  { name: 'Feb', savings: 19 },
  { name: 'Mar', savings: 15 },
  { name: 'Apr', savings: 28 },
  { name: 'May', savings: 22 },
  { name: 'Jun', savings: 35 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-4xl font-bold mb-12"
      >
        My Savings Dashboard
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { icon: <PoundSterling />, label: "Total Saved", value: "£131.20", color: "text-green-400" },
          { icon: <Search />, label: "Total Comparisons", value: "48", color: "text-blue-400" },
          { icon: <Heart />, label: "Medicines Tracked", value: "6", color: "text-red-400" }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 flex items-center space-x-6"
          >
            <div className={`p-4 bg-white/5 rounded-2xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <h3 className="text-3xl font-bold">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8 h-[400px]"
      >
        <h3 className="text-xl font-bold mb-8 flex items-center">
          <TrendingUp className="mr-2 text-medical-teal" /> Savings Over Time (GBP)
        </h3>
        <div className="w-full h-full pb-10">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D9488" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0D9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `£${value}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a2b3c', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
                itemStyle={{ color: '#0D9488' }}
              />
              <Area type="monotone" dataKey="savings" stroke="#0D9488" strokeWidth={3} fillOpacity={1} fill="url(#colorSavings)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
