import React from 'react';
import { Bell, Search, User, Menu } from 'lucide-react';
import { Role } from '../../types';
import { motion } from 'framer-motion';

interface NavbarProps {
  role: Role;
  onMenuClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ role, onMenuClick }) => {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-blue-50 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onMenuClick}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl lg:hidden transition-all"
        >
          <Menu className="w-6 h-6" />
        </motion.button>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative hidden sm:block w-64 md:w-96"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full pl-10 pr-4 py-2.5 bg-blue-50/50 border border-transparent focus:border-blue-200 focus:bg-white rounded-xl outline-none transition-all text-sm text-blue-900 placeholder:text-blue-300"
          />
        </motion.div>
      </div>

      <div className="flex items-center gap-6">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative p-2 text-blue-400 hover:bg-blue-50 rounded-full transition-all"
        >
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </motion.button>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 pl-6 border-l border-blue-50"
        >
          <div className="text-right">
            <p className="text-sm font-bold text-blue-900">{role === 'admin' ? 'Admin Panel' : role === 'teacher' ? 'Teacher Panel' : 'Parent Panel'}</p>
            <p className="text-xs text-blue-400">{role === 'admin' ? 'School Principal' : role === 'teacher' ? 'Prof. Sharma' : 'Mr. Rajesh Sharma'}</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm cursor-pointer"
          >
            <User className="text-blue-600 w-6 h-6" />
          </motion.div>
        </motion.div>
      </div>
    </header>
  );
};
